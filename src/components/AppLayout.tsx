import React from 'react';

const AppLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <html lang="en" className="dark">
      <body className="bg-background text-foreground min-h-screen antialiased font-sans overflow-x-hidden">
        {children}
      </body>
    </html>
  );
};

export default AppLayout;
