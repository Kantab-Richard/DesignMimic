import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { Button } from "./ui/button";
import { Sheet, SheetContent, SheetTrigger } from "./ui/sheet";
import { Menu, Search, ShoppingCart, Bell } from "lucide-react";
import { UserContext } from "../context/UserContext";
import { Avatar, AvatarImage, AvatarFallback } from "./ui/avatar";

const Navbar = () => {
  const { user, logout } = useContext(UserContext);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 font-bold text-lg">
          🎨 <span className="hidden sm:block">DesignDepot</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
          <Link to="/designs" className="hover:text-primary">
            Templates
          </Link>
          <Link to="/designs" className="hover:text-primary">
            UI Kits
          </Link>
          <Link to="/pricing" className="hover:text-primary">
            Pricing
          </Link>
          <Link to="/about" className="hover:text-primary">
            Learn
          </Link>
        </nav>

        {/* Search Bar */}
        <div className="hidden md:flex items-center bg-muted rounded-full px-3 py-2 w-[320px]">
          <Search className="h-4 w-4 mr-2 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search templates..."
            className="bg-transparent outline-none w-full text-sm"
          />
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-3">

          <Button className="hidden md:flex rounded-full">
            Create Design
          </Button>

          <Button variant="ghost" size="icon">
            <ShoppingCart className="h-5 w-5" />
          </Button>

          <Button variant="ghost" size="icon">
            <Bell className="h-5 w-5" />
          </Button>

          {user ? (
            <>
              <Link to="/dashboard">
                <Avatar>
                  <AvatarImage src={user.avatar} />
                  <AvatarFallback>
                    {user.name?.charAt(0)}
                  </AvatarFallback>
                </Avatar>
              </Link>

              <Button
                variant="outline"
                size="sm"
                onClick={logout}
                className="hidden md:block"
              >
                Logout
              </Button>
            </>
          ) : (
            <Link to="/login">
              <Button className="rounded-full">Login</Button>
            </Link>
          )}

          {/* Mobile Menu */}
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>

            <SheetContent side="left">
              <div className="flex flex-col gap-4 mt-6">

                <Link to="/" className="font-bold text-lg">
                  DesignDepot
                </Link>

                <Link to="/designs">Templates</Link>
                <Link to="/designs">UI Kits</Link>
                <Link to="/pricing">Pricing</Link>
                <Link to="/about">Learn</Link>

                <hr />

                {user ? (
                  <>
                    <Link to="/dashboard">
                      <Button className="w-full">
                        Dashboard
                      </Button>
                    </Link>

                    <Button
                      variant="outline"
                      className="w-full"
                      onClick={logout}
                    >
                      Logout
                    </Button>
                  </>
                ) : (
                  <Link to="/login">
                    <Button className="w-full">
                      Login
                    </Button>
                  </Link>
                )}
              </div>
            </SheetContent>
          </Sheet>

        </div>
      </div>
    </header>
  );
};

export default Navbar;