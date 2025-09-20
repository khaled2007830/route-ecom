"use client";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { loginSchema, LoginFormData } from "@/app/schema/login.schema";

export default function Login() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<LoginFormData>({
    defaultValues: {
      email: "",
      password: "",
    },
    resolver: zodResolver(loginSchema),
  });

  async function handleLogin(value: LoginFormData) {
    setIsLoading(true);
    console.log(value);

    try {
      const response = await axios.post(
        "https://ecommerce.routemisr.com/api/v1/auth/signin",
        value
      );
      console.log(response);

      if (response.data.message === "success") {
        toast("Login successful", {
          position: "top-center",
          duration: 3000,
          style: { backgroundColor: "#22c55e", color: "white" },
        });
        form.reset();
        if (response.data.token) {
          localStorage.setItem("token", response.data.token);
        }
        router.push("/home");
      }
    } catch (err: unknown) {
      if (axios.isAxiosError(err) && err.response?.data?.message) {
        console.log(err.response.data.message);
        toast(err.response.data.message, {
          position: "top-center",
          duration: 3000,
          style: { backgroundColor: "#ef4444", color: "white" },
        });
      } else {
        console.log("Login error:", err);
        toast("An error occurred during login", {
          position: "top-center",
          duration: 3000,
          style: { backgroundColor: "#ef4444", color: "white" },
        });
      }
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="container w-[50%] mx-auto p-10 font-medium bg-gray-100 mt-10 rounded-md">
      <h1 className="text-4xl text-black text-center">Login Now</h1>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(handleLogin)}>
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email </FormLabel>
                <FormControl>
                  <Input placeholder="Email" type="email" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Password</FormLabel>
                <FormControl>
                  <Input placeholder="Password" type="password" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <button
            type="submit"
            disabled={isLoading}
            className="text-white bg-black py-3 my-3 rounded-md w-full hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? "Logging in..." : "Login"}
          </button>
        </form>
      </Form>
    </div>
  );
}
