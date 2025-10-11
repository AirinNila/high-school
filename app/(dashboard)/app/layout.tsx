import { ThemeProvider } from 'next-themes';
import React from 'react'

const layout = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  return (
    <div>
      <ThemeProvider
        attribute="class"
        defaultTheme="system"
        enableSystem
        disableTransitionOnChange
      >
        {children}
      </ThemeProvider>
    </div>
  )
}

export default layout