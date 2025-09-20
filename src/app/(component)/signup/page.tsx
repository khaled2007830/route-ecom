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
import { registerSchema, RegisterFormData } from "@/app/schema/register.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

export default function Signup() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  
  const form = useForm<RegisterFormData>({
    defaultValues: {
      name: "",
      email: "",
      password: "",
      rePassword: "",
      phone: "",
    },
    resolver: zodResolver(registerSchema)
  });

  async function handleRegister(value: RegisterFormData) {
    setIsLoading(true);
    console.log(value);

    try {
      const response = await axios.post("https://ecommerce.routemisr.com/api/v1/auth/signup", value);
      console.log(response);
      if (response.data.message === "success") {
        toast("Registration successful", { 
          position: "top-center", 
          duration: 3000,
          style: { backgroundColor: "#22c55e", color: "white" }
        });
        form.reset();
        router.push("/login");
      }
    } catch (err: unknown) {
      if (axios.isAxiosError(err) && err.response?.data?.message) {
        console.log(err.response.data.message);
        toast(err.response.data.message, { 
          position: "top-center", 
          duration: 3000,
          style: { backgroundColor: "#ef4444", color: "white" }
        });
      } else {
        console.log("Registration error:", err);
        toast(" An error occurred during signup ", { 
          position: "top-center", 
          duration: 3000,
          style: { backgroundColor: "#ef4444", color: "white" }
        });
      }
    } finally {
      setIsLoading(false);
    }
  }

  console.log(form);

  return (
    <div className="container w-[50%] mx-auto p-10 font-medium bg-gray-100 mt-10 rounded-md">
      <h1 className="text-4xl text-black text-center ">Register Now</h1>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(handleRegister)}>
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Name </FormLabel>
                <FormControl>
                  <Input placeholder="Name" type="text" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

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
                <FormLabel>password  </FormLabel>
                <FormControl>
                  <Input placeholder="Password" type="password" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="rePassword"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Confirm Password </FormLabel>
                <FormControl>
                  <Input placeholder="Re-Password" type="password" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="phone"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Phone  </FormLabel>
                <FormControl>
                  <Input placeholder="Phone" type="tel" {...field} />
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
            {isLoading ? "Signing up..." : "Register"}
          </button>

        </form>
      </Form>
    </div>
  );
}
