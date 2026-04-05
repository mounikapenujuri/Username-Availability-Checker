taken_usernames = ["admin", "mounika", "user123", "student", "test"]

username = input("Enter username: ").lower()

if username in taken_usernames:
    print("Username already taken")
else:
    print("Username available")