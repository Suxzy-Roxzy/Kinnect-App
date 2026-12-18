"use server";
import { prisma } from "@/lib/prisma";
import { GroupType } from "@/validators/types/group";
import { getUserProfile } from "./user";
import { getUserId } from "./auth";

interface groupIdType {
  groupId: string;
}

export async function CreateGroup(data: GroupType) {
  const user = await getUserId();
  const userId = user.userId;

  const Group = await prisma.group.create({
    data: {
      groupName: data.groupName,
      groupBio: data.groupBio,
      userId: userId,
    },
  });

  if (!Group) {
    return {
      success: false,
      message: "Failed to create group",
    };
  }

  return {
    success: true,
    data: Group,
    message: null,
  };
}

export async function adminAsMember(userId: string, groupId: string) {
  const group = await prisma.group.update({
    where: {
      id: groupId,
    },
    data: {
      members: {
        connect: { id: userId },
      },
    },
  });
  return group;
}

export async function getUserGroup(groupId: string) {
  const user = await getUserId();
  const userId = user.userId;

  if (!user) {
    throw new Error("User Not found!");
  }

  const group = await prisma.group.findUnique({
    where: {
      id: groupId,
    },
  });

  // Ensure the group belongs to the logged-in user
  if (!group || group.userId !== userId) {
    return null;
  }

  return group;
}

export async function getGroups() {
  const user = await getUserId();
  if (!user.userId) {
    throw new Error("No User Was found!");
  }

  const groups = await prisma.group.findMany({
    where: {
      userId: user?.userId,
    },
  });

  return {
    success: true,
    data: groups,
  };
}

// export async function getUserProfile() {
//   const userId = await getCurrentUser();
//   if (!userId) {
//     return {
//       success: false,
//       error: "You might not be logged in",
//     };
//   } else if (!userId.data?.id) {
//     throw new Error("User ID is required");
//   }
//   const profile = prisma.onboarding.findUnique({
//     where: {
//       userId: userId.data.id,
//     },
//   });

//   if (!profile) {
//     return {
//       success: false,
//       error: "User profile not found",
//     };
//   }

//   return {
//     success: true,
//     data: profile,
//   };
// }

// export async function getGroupById() {
//     const groupData = await CreateGroup()

//   const group = await prisma.group.findUnique({
//     where: {
//       id: groupId,
//     },
//   });
//   return group;
// }

// export async function getUserProfile() {
//   const userId = await getCurrentUser();
//   if (!userId) {
//     return {
//       success: false,
//       error: "You might not be logged in",
//     };
//   } else if (!userId.data?.id) {
//     throw new Error("User ID is required");
//   }
//   const profile = prisma.onboarding.findUnique({
//     where: {
//       userId: userId.data.id,
//     },
//   });

//   if (!profile) {
//     return {
//       success: false,
//       error: "User profile not found",
//     };
//   }

//   return {
//     success: true,
//     data: profile,
//   };
// }
