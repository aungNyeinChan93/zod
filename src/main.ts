import { z } from 'zod'

// Schema
const UserScheme = z.object({
  name: z.string(),
  email: z.string().email(),
  phone: z.number()
});

const validateUser = UserScheme.safeParse({
  name: 'aung',
  email: "aung@gmail.com",
  phone: "56565656"
});

if (!validateUser.success) {
  // console.log(validateUser.error.format().phone?._errors[0]);
  console.log(validateUser.error.format());
} else {
  console.log(validateUser.data);
}

// optional and default
const AddressSchema = z.object({
  street: z.string(),
  city: z.string().default('YGN'),
  township: z.string().optional()
});

const addressValidate = AddressSchema.safeParse({
  street: 'rose street',
});

console.log(addressValidate.data?.street);


// nested object
const PostSchema = z.object({
  name: z.string(),
  desc: z.string(),
  image: z.string(),
  comments: z.object({
    userId: z.number(),
    message: z.string()
  }).optional()
});

const postOne = {
  name: 'Post one',
  desc: 'post one desc',
  image: 'image one',
  comments: {
    userId: 4,
    message: 'post one message'
  }
}
const validatePost = PostSchema.safeParse(postOne);
validatePost.success && console.log(validatePost.data);

// const validatePost2 = PostSchema.parse(postOne);
// console.log(validatePost2);


// array
const SkillSchema = z.array(z.string());

const langSkills = ['html', 'css', 'js', 'ts', 'react', 'next', 'tailwindcss', 222];

const validateSkill = SkillSchema.safeParse(langSkills);
validateSkill.success ? console.log({ skill: validateSkill.data }) : console.log({ skillError: validateSkill.error.format() });


// object in array
const users = [
  { name: "Alice Johnson", email: "alice.johnson@example.com", phone: 9876543210 },
  { name: "Bob Smith", email: "bob.smith@example.com", phone: 9123456789 },
  { name: "Charlie Brown", email: "charlie.brown@example.com", phone: 9012345678 },
  { name: "Diana Prince", email: "diana.prince@example.com", phone: 9988776655 },
  { name: "Ethan Hunt", email: "ethan.hunt@example.com", phone: 8899776655 },
  { name: "Fiona Davis", email: "fiona.davis@example.com", phone: 9090909090 },
  { name: "George Miller", email: "george.miller@example.com", phone: 8001234567 },
  { name: "Hannah Lee", email: "hannah.lee@example.com", phone: 7776543210 },
  { name: "Ian Wright", email: "ian.wright@example.com", phone: 7665432109 },
  { name: "Jenna Cole", email: "jenna.cole@example.com", phone: 7554321098 }
];

const UsersSchema = z.array(UserScheme)

const validateUsers = UsersSchema.safeParse(users);

validateUsers.success && console.log(validateUsers.data);


// enum
const AdminSchema = z.object({
  name: z.string(),
  roles: z.array(z.enum(['user', 'guest', 'admin']))
});

const adminUserOne = {
  name: 'admin 1',
  roles: ['admin']
}

const validateAdmin = AdminSchema.safeParse(adminUserOne);
validateAdmin.success && console.log({ admin: validateAdmin.data });

// type
type Admin = z.infer<typeof AdminSchema>
type User = z.infer<typeof UserScheme>
type Users = z.infer<typeof UsersSchema>

const adminTwo: Admin = {
  name: "admin two",
  roles: ['admin', "user"]
};
console.log(AdminSchema.safeParse(adminTwo).data);


// parse with tryCatch
const userTwo: User = {
  email: 'aung@gmail.com',
  name: 'aung',
  phone: '2323232323' //number
};

try {
  const validateUser = UserScheme.parse(userTwo);
  console.log(validateUser);

} catch (error) {
  if (error instanceof Error) {
    console.error({ '❌': error.message })
  }
}
