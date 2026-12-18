"use server";

import cloudinary from "@/lib/cloudinary";
import { jwtPayload, verifyJwt } from "@/lib/jwt";
import { prisma } from "@/lib/prisma";
import { CreateUseronboardingtype } from "@/validators/schema/user";
import { cookies } from "next/headers";
import { getUserId } from "./auth";

// import { getUserId } from "./auth";

// revalidating token function
export async function revalidateToken() {
  const cookieStore = await cookies();
  const token = cookieStore.get("session")?.value;
  if (!token) {
    return {
      success: false,
      error: "Token not found!",
    };
  }

  const payload = verifyJwt<jwtPayload>(token);

  if (!payload) {
    return {
      success: false,
      error: "invalid Session!",
    };
  }
}
// Getting data from the database of the current user logged in and returning the data to the frontend
export async function getCurrentUser() {
  const cookieStore = await cookies();
  const token = cookieStore.get("session")?.value;

  if (!token) {
    return {
      success: false,
      error: "No active session!",
    };
  }

  const payload = verifyJwt<jwtPayload>(token);

  if (!payload) {
    return {
      success: false,
      error: "invalid Session!",
    };
  }

  const user = await prisma.user.findUnique({
    where: {
      id: payload.userId,
    },
    omit: {
      password: true,
    },
  });

  if (!user) {
    return {
      success: false,
      error: "User Not found!",
    };
  }

  return {
    success: true,
    data: user,
  };
}

// Create a user information first...
export async function CreateUseronboarding(data: CreateUseronboardingtype) {
  const userData = await getCurrentUser();
  if (!userData) {
    return {
      success: false,
      error: " You might not be logged in",
    };
  }
  if (!userData.data?.id) {
    throw new Error("User ID is required");
  }

  // Run a check to know if User already field the fields before creating a new one
  const existingOnboarding = await prisma.onboarding.findUnique({
    where: {
      userId: userData.data.id,
    },
  });

  if (existingOnboarding) {
    return {
      success: false,
      error: "Onboarding information already exists for this user",
    };
  }

  const onboarding = await prisma.$transaction([
    prisma.onboarding.create({
      data: {
        userId: userData.data.id,
        address: data.address,
        gender: data.gender,
        phone: data.phone,
        occupation: data.occupation,
        occupationBio: data.occupationBio,
        marriagestatus: data.marriagestatus,
        state: data.state,
        bio: data.bio,
        imgUrl: data.img_url || "",
        religon: data.religon,
        DOB: data.DOB,
        LGA: data.LGA,
        city: data.city,
      },
    }),

    prisma.user.update({
      where: {
        id: userData.data.id,
      },
      data: {
        isProfileCompleted: true,
      },
    }),
  ]);
  return {
    success: true,
    data: onboarding,
    error: null,
  };
}

// Getting the user's information (i.e Onbording Data)
export async function getUserProfile() {
  const userId = await getCurrentUser();
  if (!userId) {
    return {
      success: false,
      error: "You might not be logged in",
    };
  } else if (!userId.data?.id) {
    throw new Error("User ID is required");
  }
  const profile = prisma.onboarding.findUnique({
    where: {
      userId: userId.data.id,
    },
  });

  if (!profile) {
    return {
      success: false,
      error: "User profile not found",
    };
  }

  return {
    success: true,
    data: profile,
  };
}

// Updating the user's information (i.e Onbording Data)
export async function updateUserProfile(data: CreateUseronboardingtype) {
  const userId = await getCurrentUser();
  if (!userId) {
    return {
      success: false,
      error: "You might not be logged in",
    };
  } else if (!userId.data?.id) {
    throw new Error("User ID is required");
  }

  const profile = await prisma.onboarding.update({
    where: {
      userId: userId.data.id,
    },
    data,
  });

  return {
    success: true,
    data: profile,
  };
}

// Uploading the user's profile picture and getting the profile url and updating the user's profile picture in the database
export async function uploadProfilePicture(formData: FormData) {
  const file = formData.get("file") as File;

  if (!(file instanceof File) || file.size === 0) {
    // throw new Error("Please Select A file");
    return {
      success: false,
      error: "Please Select a file",
    };
  }

  const bytes = await file.arrayBuffer();
  const buffer = Buffer.from(bytes);

  const result = await new Promise((resolve, reject) => {
    cloudinary.uploader
      .upload_stream(
        {
          folder: "profile_pictures",
        },
        (error, result) => {
          if (error) {
            reject(error);
          } else {
            resolve(result);
          }
        },
      )
      .end(buffer);
  });

  const imageUrl = (result as { secure_url: string }).secure_url;

  const userId = await getCurrentUser();
  if (!userId) {
    return {
      success: false,
      error: "You might not be logged in",
    };
  } else if (!userId.data?.id) {
    throw new Error("User ID is required");
  }

  const profile = await prisma.onboarding.update({
    where: {
      userId: userId.data.id,
    },
    data: {
      imgUrl: imageUrl,
    },
  });

  return {
    success: true,
    data: profile,
  };
}

// Deleting a user from the database
export async function deleteUser() {
  const cookieStore = await revalidateToken();
  if (!cookieStore?.success) {
    return {
      success: false,
      error: cookieStore?.error || "Failed to revalidate token",
    };
  }
  const data = await getCurrentUser();
  if (!data?.success) {
    throw new Error(data?.error || "Failed to get current user");
    // return {
    //   success: false,
    //   error: data?.error || "Failed to get current user",
    // };
  }

  const userToDelete = await prisma.user.delete({
    where: {
      id: data?.data?.id,
    },
  });

  return {
    success: true,
    message: "User deleted successfully",
    data: userToDelete,
  };
}

//Check if User has completed Profile
export async function checkProfileCompletion() {
  const user = await getUserId();

  if (!user?.userId) {
    return {
      success: false,
      message: "You are not logged in",
    };
  }

  const currentUser = await prisma.user.findUnique({
    where: {
      id: user.userId,
    },
    select: {
      isProfileCompleted: true,
    },
  });

  if (!currentUser) {
    return {
      success: false,
      message: "Profile is not Completed",
    };
  }

  return {
    success: true,
    message: "Profile is completed",
    data: currentUser,
  };
}

// import { prisma } from '@/lib/prisma'
// import { revalidatePath } from 'next/cache'

// // Alumni Actions
// export async function getAllAlumni() {
//   try {
//     const alumni = await prisma.alumni.findMany({
//       orderBy: { createdAt: 'desc' },
//     })
//     return { success: true, data: alumni }
//   } catch (error) {
//     console.error('Failed to fetch alumni:', error)
//     return { success: false, error: 'Failed to fetch alumni' }
//   }
// }

// export async function createAlumni(data: any) {
//   try {
//     const alumni = await prisma.alumni.create({ data })
//     revalidatePath('/admin/alumni')
//     revalidatePath('/alumni')
//     return { success: true, data: alumni }
//   } catch (error) {
//     console.error('Failed to create alumni:', error)
//     return { success: false, error: 'Failed to create alumni' }
//   }
// }

// export async function updateAlumni(id: string, data: any) {
//   try {
//     const alumni = await prisma.alumni.update({
//       where: { id },
//       data,
//     })
//     revalidatePath('/admin/alumni')
//     revalidatePath('/alumni')
//     return { success: true, data: alumni }
//   } catch (error) {
//     console.error('Failed to update alumni:', error)
//     return { success: false, error: 'Failed to update alumni' }
//   }
// }

// export async function deleteAlumni(id: string) {
//   try {
//     await prisma.alumni.delete({ where: { id } })
//     revalidatePath('/admin/alumni')
//     revalidatePath('/alumni')
//     return { success: true }
//   } catch (error) {
//     console.error('Failed to delete alumni:', error)
//     return { success: false, error: 'Failed to delete alumni' }
//   }
// }

// // Blog Actions
// export async function getAllBlogPosts() {
//   try {
//     const posts = await prisma.blog.findMany({
//       orderBy: { createdAt: 'desc' },
//     })
//     return { success: true, data: posts }
//   } catch (error) {
//     console.error('Failed to fetch blog posts:', error)
//     return { success: false, error: 'Failed to fetch blog posts' }
//   }
// }

// export async function getBlogPostById(id: string) {
//   try {
//     const post = await prisma.blog.findUnique({
//       where: { id },
//     })
//     if (!post) {
//       return { success: false, error: 'Blog post not found' }
//     }
//     return { success: true, data: post }
//   } catch (error) {
//     console.error('Failed to fetch blog post:', error)
//     return { success: false, error: 'Failed to fetch blog post' }
//   }
// }

// export async function createBlogPost(data: any) {
//   try {
//     const post = await prisma.blog.create({ data })
//     revalidatePath('/admin/blog')
//     revalidatePath('/blog')
//     return { success: true, data: post }
//   } catch (error) {
//     console.error('Failed to create blog post:', error)
//     return { success: false, error: 'Failed to create blog post' }
//   }
// }

// export async function updateBlogPost(id: string, data: any) {
//   try {
//     const post = await prisma.blog.update({
//       where: { id },
//       data,
//     })
//     revalidatePath('/admin/blog')
//     revalidatePath('/blog')
//     return { success: true, data: post }
//   } catch (error) {
//     console.error('Failed to update blog post:', error)
//     return { success: false, error: 'Failed to update blog post' }
//   }
// }

// export async function deleteBlogPost(id: string) {
//   try {
//     await prisma.blog.delete({ where: { id } })
//     revalidatePath('/admin/blog')
//     revalidatePath('/blog')
//     return { success: true }
//   } catch (error) {
//     console.error('Failed to delete blog post:', error)
//     return { success: false, error: 'Failed to delete blog post' }
//   }
// }

// // Gallery Actions
// export async function getAllGalleryImages() {
//   try {
//     const images = await prisma.gallery.findMany({
//       orderBy: { createdAt: 'desc' },
//     })
//     return { success: true, data: images }
//   } catch (error) {
//     console.error('Failed to fetch gallery images:', error)
//     return { success: false, error: 'Failed to fetch gallery images' }
//   }
// }

// export async function createGalleryImage(data: any) {
//   try {
//     const image = await prisma.gallery.create({ data })
//     revalidatePath('/admin/gallery')
//     revalidatePath('/gallery')
//     return { success: true, data: image }
//   } catch (error) {
//     console.error('Failed to create gallery image:', error)
//     return { success: false, error: 'Failed to create gallery image' }
//   }
// }

// export async function updateGalleryImage(id: string, data: any) {
//   try {
//     const image = await prisma.gallery.update({
//       where: { id },
//       data,
//     })
//     revalidatePath('/admin/gallery')
//     revalidatePath('/gallery')
//     return { success: true, data: image }
//   } catch (error) {
//     console.error('Failed to update gallery image:', error)
//     return { success: false, error: 'Failed to update gallery image' }
//   }
// }

// export async function deleteGalleryImage(id: string) {
//   try {
//     await prisma.gallery.delete({ where: { id } })
//     revalidatePath('/admin/gallery')
//     revalidatePath('/gallery')
//     return { success: true }
//   } catch (error) {
//     console.error('Failed to delete gallery image:', error)
//     return { success: false, error: 'Failed to delete gallery image' }
//   }
// }

// // Review Actions
// export async function getAllReviews() {
//   try {
//     const reviews = await prisma.review.findMany({
//       orderBy: { createdAt: 'desc' },
//     })
//     return { success: true, data: reviews }
//   } catch (error) {
//     console.error('Failed to fetch reviews:', error)
//     return { success: false, error: 'Failed to fetch reviews' }
//   }
// }

// export async function createReview(data: any) {
//   try {
//     const review = await prisma.review.create({ data })
//     revalidatePath('/admin/reviews')
//     revalidatePath('/reviews')
//     return { success: true, data: review }
//   } catch (error) {
//     console.error('Failed to create review:', error)
//     return { success: false, error: 'Failed to create review' }
//   }
// }

// export async function updateReview(id: string, data: any) {
//   try {
//     const review = await prisma.review.update({
//       where: { id },
//       data,
//     })
//     revalidatePath('/admin/reviews')
//     revalidatePath('/reviews')
//     return { success: true, data: review }
//   } catch (error) {
//     console.error('Failed to update review:', error)
//     return { success: false, error: 'Failed to update review' }
//   }
// }

// export async function deleteReview(id: string) {
//   try {
//     await prisma.review.delete({ where: { id } })
//     revalidatePath('/admin/reviews')
//     revalidatePath('/reviews')
//     return { success: true }
//   } catch (error) {
//     console.error('Failed to delete review:', error)
//     return { success: false, error: 'Failed to delete review' }
//   }
// }

// // Course Actions
// export async function getAllCourses() {
//   try {
//     const courses = await prisma.course.findMany({
//       orderBy: { createdAt: 'desc' },
//     })
//     return { success: true, data: courses }
//   } catch (error) {
//     console.error('Failed to fetch courses:', error)
//     return { success: false, error: 'Failed to fetch courses' }
//   }
// }

// export async function getCourseById(id: string) {
//   try {
//     const course = await prisma.course.findUnique({
//       where: { id },
//     })
//     if (!course) {
//       return { success: false, error: 'Course not found' }
//     }
//     return { success: true, data: course }
//   } catch (error) {
//     console.error('Failed to fetch course:', error)
//     return { success: false, error: 'Failed to fetch course' }
//   }
// }

// export async function createCourse(data: any) {
//   try {
//     const course = await prisma.course.create({ data })
//     revalidatePath('/admin/courses')
//     revalidatePath('/courses')
//     return { success: true, data: course }
//   } catch (error) {
//     console.error('Failed to create course:', error)
//     return { success: false, error: 'Failed to create course' }
//   }
// }

// export async function updateCourse(id: string, data: any) {
//   try {
//     const course = await prisma.course.update({
//       where: { id },
//       data,
//     })
//     revalidatePath('/admin/courses')
//     revalidatePath('/courses')
//     return { success: true, data: course }
//   } catch (error) {
//     console.error('Failed to update course:', error)
//     return { success: false, error: 'Failed to update course' }
//   }
// }

// export async function deleteCourse(id: string) {
//   try {
//     await prisma.course.delete({ where: { id } })
//     revalidatePath('/admin/courses')
//     revalidatePath('/courses')
//     return { success: true }
//   } catch (error) {
//     console.error('Failed to delete course:', error)
//     return { success: false, error: 'Failed to delete course' }
//   }
// }

// // Contact Actions
// export async function getAllContacts() {
//   try {
//     const contacts = await prisma.contact.findMany({
//       orderBy: { createdAt: 'desc' },
//     })
//     return { success: true, data: contacts }
//   } catch (error) {
//     console.error('Failed to fetch contacts:', error)
//     return { success: false, error: 'Failed to fetch contacts' }
//   }
// }

// export async function markContactAsRead(id: string) {
//   try {
//     const contact = await prisma.contact.update({
//       where: { id },
//       data: { isRead: true },
//     })
//     revalidatePath('/admin/contact')
//     return { success: true, data: contact }
//   } catch (error) {
//     console.error('Failed to mark contact as read:', error)
//     return { success: false, error: 'Failed to mark contact as read' }
//   }
// }

// export async function deleteContact(id: string) {
//   try {
//     await prisma.contact.delete({ where: { id } })
//     revalidatePath('/admin/contact')
//     return { success: true }
//   } catch (error) {
//     console.error('Failed to delete contact:', error)
//     return { success: false, error: 'Failed to delete contact' }
//   }
// }

// 'use server'

// import { prisma } from '@/lib/prisma'
// import bcrypt from 'bcrypt'

// export async function authenticateAdmin(email: string, password: string) {
//   try {
//     // Try database authentication
//     const admin = await prisma.admin.findUnique({
//       where: { email },
//     })

//     if (!admin) {
//       return { success: false, error: 'Invalid credentials' }
//     }

//     // Compare hashed password
//     const passwordMatch = await bcrypt.compare(password, admin.password)

//     if (!passwordMatch) {
//       return { success: false, error: 'Invalid credentials' }
//     }

//     return {
//       success: true,
//       data: {
//         token: 'admin-token',
//         admin: { id: admin.id, email: admin.email, name: admin.name }
//       }
//     }
//   } catch (error) {
//     console.error('Failed to login:', error)
//     return { success: false, error: 'Failed to login' }
//   }
// }
