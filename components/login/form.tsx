"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { FormInput } from "@/components/ui/form-input";
import { loginUser } from "@/lib/auth";
import { loginSchema, type LoginFormValues } from "@/lib/validations/auth";
import { type LoginResponse } from "@/types/auth";
import toast from "react-hot-toast";

const loginTitle = "Welcome back";
const loginSubtitle = "Sign in to your account to continue";

export default function LoginForm() {
  const {
    control,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      username: "",
      password: "",
    },
  });

  const login = useMutation<LoginResponse, Error, LoginFormValues>({
    mutationFn: async (values) => {
      return loginUser({
        username: values.username,
        password: values.password,
      });
    },
    onMutate: () => {
      toast.loading("Signing in...");
    },
    onSuccess: (data) => {
      toast.dismiss();
      toast.success(`Login successful! Welcome ${data.firstName || "back"}.`);
    },
    onError: (error) => {
      toast.dismiss();
      toast.error(error.message || "Login failed. Please try again.");
    },
  });

  const onSubmit = (values: LoginFormValues) => {
    login.mutate(values);
  };

  return (
    <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-xl">
      <h1 className="text-2xl font-semibold text-slate-900">{loginTitle}</h1>
      <p className="mt-2 text-sm text-slate-600">{loginSubtitle}</p>

      <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4">
        <FormInput
          control={control}
          name="username"
          label="Email or Username"
          type="text"
          placeholder="Enter your email or username"
          autoComplete="username"
          required
        />

        <FormInput
          control={control}
          name="password"
          label="Password"
          required
          type="password"
          placeholder="Enter your password"
          autoComplete="current-password"
        />

        <Button
          type="submit"
          className="h-10 w-full"
          disabled={isSubmitting || login.isPending}
        >
          {login.isPending ? (
            <span className="flex items-center gap-2">
              <svg
                className="h-4 w-4 animate-spin"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                />
                <path
                  className="opacity-75"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A8 8 0 0112 4v4a4 4 0 00-2 7.291z"
                  fill="currentColor"
                />
              </svg>
              Signing in...
            </span>
          ) : (
            "Login"
          )}
        </Button>
      </form>

      <p className="mt-4 text-center text-sm text-slate-500">
        Don&apos;t have an account?{" "}
        <a href="#" className="font-medium text-slate-900 hover:underline">
          Sign up
        </a>
      </p>
    </div>
  );
}
