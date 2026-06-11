"use client"

import Link from "next/link"

import { navItems } from "../data/navItems"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu"

const currentYear = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="flex justify-center content-center">
      <div className="container mx-auto flex flex-col items-center">
        <div className="flex flex-wrap items-center justify-center">
            <NavigationMenu>
                <NavigationMenuList>
                    {navItems.map((item) => (
                    <NavigationMenuItem key={item.title}>
                        {"items" in item ? (
                        <>
                            <NavigationMenuTrigger>
                            {item.title}
                            </NavigationMenuTrigger>

                            <NavigationMenuContent>
                            <ul className="grid w-[400px] gap-3 p-4">
                                {item.items.map((subItem) => (
                                <li key={subItem.href}>
                                    <NavigationMenuLink asChild>
                                    <Link
                                        href={subItem.href}
                                        className="block rounded-md p-3 hover:bg-accent"
                                    >
                                        <div className="font-medium">
                                        {subItem.title}
                                        </div>
                                        <p className="text-sm text-muted-foreground">
                                        {subItem.description}
                                        </p>
                                    </Link>
                                    </NavigationMenuLink>
                                </li>
                                ))}
                            </ul>
                            </NavigationMenuContent>
                        </>
                        ) : (
                        <NavigationMenuLink
                            asChild
                            className={navigationMenuTriggerStyle()}
                        >
                            <Link href={item.href}>{item.title}</Link>
                        </NavigationMenuLink>
                        )}
                    </NavigationMenuItem>
                    ))}
                </NavigationMenuList>
            </NavigationMenu>
        </div>
        <div className="mt-6 !text-sm !font-normal text-gray-500">
          Copyright &copy; {currentYear} Material Tailwind
        </div>
      </div>
    </footer>
  );
}