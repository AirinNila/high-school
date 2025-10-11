import { Footer } from '@/components/Footer';
import { Header } from '@/components/header/Header';
import { ThemeProvider } from 'next-themes';
import React from 'react'

const layout = ({
    children,
}: {
    children: React.ReactNode;
}) => {
    return (
        <div className='bg-white'>
            <ThemeProvider
                attribute="class"
                defaultTheme="light"
                enableSystem
                disableTransitionOnChange
            >
                <Header />
                {children}
                <Footer />
            </ThemeProvider>
        </div>
    )
}

export default layout