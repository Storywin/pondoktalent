"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { motion } from "framer-motion";
import { Loader2, Eye, EyeOff, ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const loginSchema = z.object({
  email: z.string().email({ message: "Email tidak valid" }),
  password: z.string().min(6, { message: "Password minimal 6 karakter" }),
});

export default function LoginPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [activeTab, setActiveTab] = useState("seeker");

  const form = useForm<z.infer<typeof loginSchema>>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  async function onSubmit(values: z.infer<typeof loginSchema>) {
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      console.log(values);
      
      // Redirect based on role (Mock logic)
      if (values.email.includes("admin")) {
        router.push("/dashboard/admin");
      } else if (activeTab === "employer") {
        router.push("/dashboard/employer");
      } else {
        router.push("/dashboard/seeker");
      }
    }, 2000);
  }

  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      {/* Left Side - Form */}
      <div className="flex items-center justify-center p-8 bg-slate-50">
        <div className="w-full max-w-md space-y-8">
          <div className="text-center mb-8">
            <Link href="/" className="inline-flex items-center gap-2 font-bold text-2xl text-emerald-800 mb-2">
              <Image src="/pondoktalent.png" alt="PondokTalent" width={48} height={48} className="h-12 w-auto bg-white rounded-lg p-1 shadow-sm" />
              <span>PondokTalent</span>
            </Link>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900 mt-4">Selamat Datang Kembali</h1>
            <p className="text-slate-500 mt-2">Masuk untuk melanjutkan perjalanan karir Anda.</p>
          </div>

          <Tabs defaultValue="seeker" className="w-full" onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-2 mb-6">
              <TabsTrigger value="seeker">Pencari Kerja</TabsTrigger>
              <TabsTrigger value="employer">Perusahaan</TabsTrigger>
            </TabsList>
            
            <TabsContent value="seeker">
              <Card className="border-0 shadow-none bg-transparent">
                <CardContent className="p-0">
                  <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                      <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Email</FormLabel>
                            <FormControl>
                              <Input placeholder="nama@email.com" {...field} className="h-12" />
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
                            <div className="relative">
                              <FormControl>
                                <Input 
                                  type={showPassword ? "text" : "password"} 
                                  placeholder="******" 
                                  {...field} 
                                  className="h-12 pr-10" 
                                />
                              </FormControl>
                              <Button
                                type="button"
                                variant="ghost"
                                size="sm"
                                className="absolute right-0 top-0 h-12 w-12 px-3 hover:bg-transparent"
                                onClick={() => setShowPassword(!showPassword)}
                              >
                                {showPassword ? (
                                  <EyeOff className="h-4 w-4 text-slate-500" />
                                ) : (
                                  <Eye className="h-4 w-4 text-slate-500" />
                                )}
                              </Button>
                            </div>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <div className="flex items-center justify-between text-sm">
                        <Link href="/forgot-password" className="text-emerald-600 hover:text-emerald-700 font-medium">
                          Lupa password?
                        </Link>
                      </div>
                      <Button type="submit" className="w-full h-12 bg-emerald-700 hover:bg-emerald-800 text-white font-bold" disabled={isLoading}>
                        {isLoading ? (
                          <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            Memproses...
                          </>
                        ) : (
                          "Masuk Sekarang"
                        )}
                      </Button>
                    </form>
                  </Form>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="employer">
               <Card className="border-0 shadow-none bg-transparent">
                <CardContent className="p-0">
                  <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                      <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Email Perusahaan</FormLabel>
                            <FormControl>
                              <Input placeholder="hrd@perusahaan.com" {...field} className="h-12" />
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
                            <div className="relative">
                              <FormControl>
                                <Input 
                                  type={showPassword ? "text" : "password"} 
                                  placeholder="******" 
                                  {...field} 
                                  className="h-12 pr-10" 
                                />
                              </FormControl>
                              <Button
                                type="button"
                                variant="ghost"
                                size="sm"
                                className="absolute right-0 top-0 h-12 w-12 px-3 hover:bg-transparent"
                                onClick={() => setShowPassword(!showPassword)}
                              >
                                {showPassword ? (
                                  <EyeOff className="h-4 w-4 text-slate-500" />
                                ) : (
                                  <Eye className="h-4 w-4 text-slate-500" />
                                )}
                              </Button>
                            </div>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                       <div className="flex items-center justify-between text-sm">
                        <Link href="/forgot-password" className="text-emerald-600 hover:text-emerald-700 font-medium">
                          Lupa password?
                        </Link>
                      </div>
                      <Button type="submit" className="w-full h-12 bg-amber-500 hover:bg-amber-600 text-slate-900 font-bold" disabled={isLoading}>
                        {isLoading ? (
                          <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            Memproses...
                          </>
                        ) : (
                          "Masuk Sebagai Perusahaan"
                        )}
                      </Button>
                    </form>
                  </Form>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>

          <div className="text-center text-sm text-slate-600 mt-6">
            Belum punya akun?{" "}
            <Link href={activeTab === "employer" ? "/register-employer" : "/register"} className="font-bold text-emerald-700 hover:underline">
              Daftar disini
            </Link>
          </div>
        </div>
      </div>

      {/* Right Side - Visual */}
      <div className="hidden lg:flex relative bg-slate-900 items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-[url('/pattern.svg')] opacity-10"></div>
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-900 to-slate-900 opacity-90"></div>
        
        <div className="relative z-10 p-12 text-white max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="w-20 h-20 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center mb-8 border border-white/20">
              <Image src="/pondoktalent.png" alt="Logo" width={48} height={48} className="w-12 h-auto brightness-0 invert" />
            </div>
            <h2 className="text-4xl font-bold mb-6 leading-tight">
              Platform Karir Terpercaya untuk Alumni Pesantren
            </h2>
            <ul className="space-y-4 text-emerald-100 text-lg">
              <li className="flex items-center gap-3">
                <div className="h-8 w-8 rounded-full bg-emerald-500/20 flex items-center justify-center">
                  <ArrowRight className="h-4 w-4 text-emerald-400" />
                </div>
                Ribuan lowongan kerja terverifikasi
              </li>
              <li className="flex items-center gap-3">
                 <div className="h-8 w-8 rounded-full bg-emerald-500/20 flex items-center justify-center">
                  <ArrowRight className="h-4 w-4 text-emerald-400" />
                </div>
                Jaringan perusahaan mitra yang luas
              </li>
              <li className="flex items-center gap-3">
                 <div className="h-8 w-8 rounded-full bg-emerald-500/20 flex items-center justify-center">
                  <ArrowRight className="h-4 w-4 text-emerald-400" />
                </div>
                Pengembangan karir profesional
              </li>
            </ul>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
