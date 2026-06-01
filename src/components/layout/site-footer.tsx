export function SiteFooter() {
  return (
    <footer className="border-t">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-4 sm:py-6 flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} AppName. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
