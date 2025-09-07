"use client";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { loginFormType, loginSchama } from "@/lib/schemas/login.schemas";
import { zodResolver } from "@hookform/resolvers/zod";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

const Page = () => {
  const router = useRouter();
  const form = useForm<loginFormType>({
    defaultValues: {
      email: "",
      password: "",
    },
    resolver: zodResolver(loginSchama),
  });
  const { handleSubmit, control } = form;
  const signin = async (values: loginFormType) => {
    const res = await signIn("credentials", {
      ...values,
      redirect: false,
    });
    console.log(res);
    if (res?.ok) {
      console.log("Asc;alsmc;");
      toast("Done");
      router.push("/");
    }

    console.log("Singin payload", values);
  };
  return (
    <div className="p-3 shadow rounded-2xl">
      <h1 className="text-3xl font-bold text-center my-3 text-blue-800">Sign in Now</h1>
      <Form {...form}>
        <form onSubmit={handleSubmit(signin)} className="space-y-6">
          <FormField
            control={control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>User Email:</FormLabel>
                <FormControl>
                  <input
                    type="email"
                    {...field}
                    className="block w-full p-4 ps-10 text-sm text-gray-900 border border-gray-300 rounded-lg bg-gray-50 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={control}
            name="password"
            render={({ field }) => (
              <FormItem>
                <FormLabel>User Password:</FormLabel>
                <FormControl>
                  <input
                    type="password"
                    {...field}
                    className="block w-full p-4 ps-10 text-sm text-gray-900 border border-gray-300 rounded-lg bg-gray-50 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button className="w-full" type="submit">
            Signin
          </Button>
        </form>
      </Form>
    </div>
  );
};

export default Page;
