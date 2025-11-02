import { UserButton } from "@clerk/nextjs";

export function CustomUserButton() {
  return (
    <UserButton
      appearance={{
        elements: {
          avatarBox:
            "h-9 w-9 rounded-full bg-gradient-to-br from-primary to-primary/30  border-2 border-none ring-none",
          userButtonAvatarBox:
            "h-9 w-9 rounded-full bg-gradient-to-br  from-primary to-primary/30",
          userButtonAvatarImage: "opacity-0 invisible",
        },
        variables: {},
      }}
    />
  );
}
