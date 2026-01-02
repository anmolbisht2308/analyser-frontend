export default function AuthLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="min-h-screen grid place-items-center bg-gradient-to-br from-background to-muted p-4">
            <div className="absolute top-4 right-4">
                {/* Theme toggle will go here */}
            </div>
            {children}
        </div>
    );
}
