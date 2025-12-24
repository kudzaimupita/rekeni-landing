import { Icons } from "@/components/icons";
import { buttonVariants } from "@/components/ui/button";
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { siteConfig } from "@/lib/config";
import { cn } from "@/lib/utils";
import Link from "next/link";
import Image from "next/image";
import { IoMenuSharp } from "react-icons/io5";

export function MobileDrawer() {
  return (
    <Drawer>
      <DrawerTrigger>
        <IoMenuSharp className="text-2xl" />
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader className="px-6">
          <Link
            href="/"
            title="servly-logo"
            className="relative mr-6 flex items-center space-x-2"
          >
            {/* <Icons.logo className="w-auto h-[40px]" />
            <DrawerTitle>{siteConfig.name}</DrawerTitle> */}
            <Image
              src="https://studio.servly.app/servly-logo-blue.svg"
              alt="servly logo"
              className="h-7 w-auto"
              width={100}
              height={28}
              onClick={() => window.location.replace("/")}
            />
          </Link>
          <DrawerDescription>The world&apos;s first framework-agnostic design system platform.</DrawerDescription>
        </DrawerHeader>
        <DrawerFooter>
          <Link
            href="/early-access"
            className={cn(
              buttonVariants({ variant: "default" }),
              "text-white rounded-full group"
            )}
          >
            {siteConfig.cta}
          </Link>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}
