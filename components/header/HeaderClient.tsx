'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Menu, Bell, MoreHorizontal } from 'lucide-react'
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { usePathname } from 'next/navigation'
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

interface HeaderClientProps {
    navbarActions: React.ReactNode
}

export function HeaderClient({ navbarActions }: HeaderClientProps) {
    const [isScrolled, setIsScrolled] = useState(false)
    const pathname = usePathname()

    const navItems = [
        { name: 'হোম', href: '/' },
        { name: 'পরিচিতি', href: '/#about' },
        { name: 'প্রধান শিক্ষক এর বার্তা', href: '/headmaster-message' },
        { name: 'একাডেমিক', href: '/academic' },
        { name: 'ভর্তি তথ্য', href: '/admission' },
        { name: 'ক্লাস রুটিন', href: '/class-routine' },
        { name: 'সিলেবাস', href: '/syllabus' },
        { name: 'পরীক্ষা ও ফলাফল', href: '/results' },
        { name: 'নোটিশ', href: '/notices' },
        { name: 'ইভেন্ট ও কার্যক্রম', href: '/activities' },
        { name: 'ফটো গ্যালারি', href: '/gallery' },
        { name: 'শিক্ষকবৃন্দ', href: '/teachers' },
        // { name: 'ছাত্রছাত্রীর তথ্য', href: '/students' },
        { name: 'যোগাযোগ', href: '/contact' },
    ]

    const isActive = (href: string) => {
        if (href === '/') return pathname === '/'
        return pathname.startsWith(href)
    }

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 10)
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    const mainNavItems = navItems.slice(0, 6)
    const dropdownNavItems = navItems.slice(6)

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-md' : 'bg-white/80 backdrop-blur-md'
                }`}
        >
            <div className="container mx-auto px-4 h-20">
                <div className="flex items-center justify-between h-full">
                    {/* Logo and Brand */}
                    <Link href="/" className="flex items-center space-x-3 group">
                        <Image
                            src={"/images/logo.png"}
                            alt="Logo"
                            width={48}
                            height={48}
                            className="rounded-full group-hover:scale-105 transition-transform"
                        />
                        <span className="font-bold text-xl text-gray-900 hidden sm:inline-block tracking-tight">
                            {"S.H.U.F.K.K.M"}
                        </span>
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden lg:flex items-center space-x-4">
                        {mainNavItems.map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={`px-2 py-1 text-sm font-medium transition-colors border-b-2 ${isActive(item.href)
                                        ? 'text-green-600 border-green-600'
                                        : 'border-transparent text-gray-700 hover:text-green-600 hover:border-green-600'
                                    }`}
                            >
                                {item.name}
                            </Link>
                        ))}

                        {/* More Dropdown */}
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="icon" className="p-2 hover:bg-green-300">
                                    <MoreHorizontal className="h-5 w-5 text-gray-700 hover:text-green-600" />
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end" className="w-56 bg-white border-green-200">
                                {dropdownNavItems.map((item) => (
                                    <DropdownMenuItem key={item.href} asChild className='cursor-pointer'>
                                        <Link
                                            href={item.href}
                                            className={`w-full block px-2 py-1.5 rounded-md ${isActive(item.href) ? 'text-green-600 font-semibold' : 'text-gray-800 hover:bg-gray-100'
                                                }`}
                                        >
                                            {item.name}
                                        </Link>
                                    </DropdownMenuItem>
                                ))}
                            </DropdownMenuContent>

                        </DropdownMenu>
                    </nav>

                    {/* Right-side Actions (Desktop + Mobile) */}
                    <div className="flex items-center gap-2 lg:gap-3">
                        {/* Grouped: Notification + Auth */}
                        <div className="hidden lg:flex items-center gap-2">
                            <Link href="/notifications">
                                <Button variant="ghost" size="icon" className="text-gray-700 hover:text-green-600 hover:bg-green-200">
                                    <Bell className="h-5 w-5" />
                                </Button>
                            </Link>

                            {/* Inject login/logout */}
                            {navbarActions}
                        </div>

                        {/* Mobile Menu */}
                        <Sheet>
                            <SheetTrigger asChild>
                                <Button variant="ghost" size="icon" className="lg:hidden text-gray-700 hover:text-green-600">
                                    <Menu className="h-6 w-6" />
                                </Button>
                            </SheetTrigger>
                            <SheetContent side="right" className="w-[300px] sm:w-[400px] bg-white px-5 pt-6">
                                <div className="flex items-center gap-3 mb-6">
                                    <Image
                                        src={process.env.NEXT_PUBLIC_INSTITUTE_LOGO_URL || "/images/logo.jpg"}
                                        alt="Logo"
                                        width={40}
                                        height={40}
                                        className="rounded-full"
                                    />
                                    <span className="font-semibold text-lg text-gray-800">
                                        {process.env.NEXT_PUBLIC_INSTITUTE_SORT_NAME || "Institute"}
                                    </span>
                                </div>

                                <nav className="flex flex-col gap-1 overflow-y-auto">
                                    {navItems.map((item) => (
                                        <Link
                                            key={item.href}
                                            href={item.href}
                                            className={`block px-4 py-2 rounded-md text-base font-medium transition-colors ${isActive(item.href)
                                                    ? 'bg-green-50 text-green-700'
                                                    : 'text-gray-800 hover:bg-gray-100'
                                                }`}
                                        >
                                            {item.name}
                                        </Link>
                                    ))}
                                </nav>

                                {/* Auth buttons in mobile drawer */}
                                <div className="mt-6 border-t pt-4">{navbarActions}</div>
                            </SheetContent>
                        </Sheet>
                    </div>
                </div>
            </div>
        </header>
    )
}



