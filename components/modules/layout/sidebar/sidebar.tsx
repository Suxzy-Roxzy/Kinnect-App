"use client";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";
import { Badge } from "@/components/ui/badge";
import { LogOut, LucideGem, Star, TrendingUp, X } from "lucide-react";
import { usePathname } from "next/navigation";
import React, { useState } from "react";
import Link from "next/link";
import { Card } from "@/components/ui/card";
import { sidebarItems } from "./sidebaritems";
import LogoutModal from "../../auth/logout";
import { getCurrentUser } from "@/data/actions/user";
import { useGetCurrentUser } from "@/data/data-hooks/use-users";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const AppSidebar = () => {
  const pathName = usePathname();
  const {
    state,
    open,
    setOpen,
    openMobile,
    setOpenMobile,
    isMobile,
    toggleSidebar,
  } = useSidebar();
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const { data: userData } = useGetCurrentUser();
  const handleClick = () => {
    // Close Side bar on mobile when link is clicked
    if (isMobile) {
      setOpenMobile(false);
    }
  };
  const handleCloseSidebar = () => {
    if (isMobile) {
      setOpenMobile(false);
    }
  };

  return (
    <>
      <Sidebar collapsible="icon" className="border-0">
        <SidebarHeader>
          <div className="flex items-center gap-2 py-3 px-2">
            <div
              className={`${
                state === "expanded" ? "bg-primary" : "bg-transparent"
              } flex h-8 w-8 items-center justify-center rounded-lg`}
            >
              <TrendingUp className="size-4 text-white" />
            </div>
            {state === "expanded" && (
              <span className="text-lg font-semibold">Kinnect App</span>
            )}
            {/* Close button for mobile */}
            {isMobile && (
              <Button
                variant="ghost"
                size="icon"
                onClick={handleCloseSidebar}
                className="ml-auto h-8 w-8"
              >
                <X className="h-5 w-5" />
              </Button>
            )}
          </div>
        </SidebarHeader>

        <ScrollArea className="h-screen">
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupContent>
                <SidebarMenu className={state === "collapsed" ? "" : "px-3"}>
                  {sidebarItems.map((item) => {
                    const isActive = pathName === item.href;

                    return (
                      <SidebarMenuItem key={item.label}>
                        <SidebarMenuButton
                          asChild
                          isActive={isActive}
                          tooltip={item.label}
                          className="h-[36px]"
                        >
                          <Link href={item.href} onClick={handleClick}>
                            {item.icon && <item.icon size={18} />}
                            <span>{item.label}</span>
                          </Link>
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    );
                  })}

                  <SidebarMenuItem>
                    <SidebarMenuButton
                      tooltip="logout"
                      className="mt-4"
                      onClick={() => setShowLogoutModal(true)}
                    >
                      <LogOut size={20} />
                      <span>Logout</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>
        </ScrollArea>

        <SidebarFooter className="px-3">
          {state === "expanded" && (
            <Card className="p-3 bg-card border border-border shadow-none">
              <div className="flex flex-col gap-3 items-center justify-center">
                <Avatar>
              {/* <AvatarImage
                src={userProfile?.avatar || undefined}
                alt={`${userProfile?.first_name} ${userProfile?.last_name}`}
                className="object-cover object-top"
              /> */}
              <AvatarFallback>
                {userData?.first_name
                  ? userData.first_name.charAt(0).toUpperCase()
                  : ""}
              </AvatarFallback>
            </Avatar>
                <div className="flex flex-col gap-1 items-center ">
                  {userData?.first_name && userData?.last_name && (
                    <Badge variant="info" className="text-xs p-3.5">
                      {userData?.first_name} {userData?.last_name}
                    </Badge>
                    //   <span className="text-sm text-muted-foreground">
                    //   </span>
                  )}
                </div>
              </div>
            </Card>
          )}
        </SidebarFooter>
      </Sidebar>
      <LogoutModal
        open={showLogoutModal}
        handleToggle={() => setShowLogoutModal(false)}
      />
    </>
  );
};

export default AppSidebar;
