"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { motion } from "framer-motion";
import { Loader2, Eye, EyeOff, Building2, CheckCircle, ArrowRight } from "lucide-react";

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
import { Card, CardContent } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";

const registerEmployerSchema = z.object({
  companyName: z.string().min(2, "Nama perusahaan minimal 2 karakter"),
  email: z.string().email("Email perusahaan tidak valid"),
  industry: z.string().min(2, "Industri wajib diisi"),
  password: z.string().min(8, "Password minimal 8 karakter"),
  confirmPassword: z.string(),
  terms: z.boolean().refine((val) => val === true, "Anda harus menyetujui syarat & ketentuan"),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Password tidak cocok",
  path: ["confirmPassword"],
});

export default function RegisterEmployerPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const form = useForm<z.infer<typeof registerEmployerSchema>>({
    resolver: zodResolver(registerEmployerSchema),
    defaultValues: {
      companyName: "",
      email: "",
      industry: "",
      password: "",
      confirmPassword: "",
      terms: false,
    },
  });

  async function onSubmit(values: z.infer<typeof registerEmployerSchema>) {
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      console.log(values);
      router.push("/dashboard/employer");
    }, 2000);
  }

  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      {/* Left Side - Visual */}
      <div className="hidden lg:flex relative bg-amber-500 items-center justify-center overflow-hidden order-last lg:order-first">
        <div className="absolute inset-0 bg-[url('/pattern.svg')] opacity-10"></div>
        <div className="absolute inset-0 bg-gradient-to-tr from-amber-600 to-amber-400 opacity-90"></div>
        
        <div className="relative z-10 p-12 text-slate-900 max-w-2xl">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-slate-900 text-sm font-bold mb-6 border border-white/30">
              <Building2 className="h-4 w-4" />
              Daftar Sebagai Perusahaan Mitra
            </div>
            <h2 className="text-4xl font-bold mb-6 leading-tight text-white">
              Rekrut Talenta Terbaik yang Berintegritas & Profesional
            </h2>
            <div className="space-y-6">
              {[
                "Akses database ribuan alumni pesantren",
                "Posting lowongan kerja tanpa batas",
                "Screening kandidat yang efisien",
                "Branding perusahaan di komunitas santri"
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-4 group">
                  <div className="h-10 w-10 rounded-full bg-white/20 flex items-center justify-center group-hover:bg-white transition-colors">
                    <CheckCircle className="h-5 w-5 text-white group-hover:text-amber-600" />
                  </div>
                  <span className="text-lg text-white font-medium">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Right Side - Form */}
      <div className="flex items-center justify-center p-8 bg-slate-50">
        <div className="w-full max-w-md space-y-8">
          <div className="text-center mb-8">
            <Link href="/" className="inline-flex items-center gap-2 font-bold text-2xl text-emerald-800 mb-2">
              <Image src="/pondoktalent.png" alt="PondokTalent" width={48} height={48} className="h-12 w-auto bg-white rounded-lg p-1 shadow-sm" />
              <span>PondokTalent</span>
            </Link>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900 mt-4">Pendaftaran Perusahaan</h1>
            <p className="text-slate-500 mt-2">Bergabunglah dengan jaringan mitra kami.</p>
          </div>

          <Card className="border-0 shadow-none bg-transparent">
            <CardContent className="p-0">
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                  <FormField
                    control={form.control}
                    name="companyName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Nama Perusahaan / Bisnis</FormLabel>
                        <FormControl>
                          <Input placeholder="PT. Nama Perusahaan" {...field} className="h-12" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                     <FormField
                      control={form.control}
                      name="industry"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Industri</FormLabel>
                          <FormControl>
                            <Input placeholder="e.g. Teknologi" {...field} className="h-12" />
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
                          <FormLabel>Email Bisnis</FormLabel>
                          <FormControl>
                            <Input placeholder="hrd@company.com" {...field} className="h-12" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
                    <FormField
                      control={form.control}
                      name="confirmPassword"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Konfirmasi</FormLabel>
                          <FormControl>
                            <Input 
                              type={showPassword ? "text" : "password"} 
                              placeholder="******" 
                              {...field} 
                              className="h-12" 
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="terms"
                    render={({ field }) => (
                      <FormItem className="flex flex-row items-start space-x-3 space-y-0 py-2">
                        <FormControl>
                          <Checkbox
                            checked={field.value}
                            onCheckedChange={field.onChange}
                          />
                        </FormControl>
                        <div className="space-y-1 leading-none">
                          <FormLabel className="font-normal text-slate-600">
                            Saya setuju dengan <Link href="/terms" className="text-emerald-600 hover:underline">Syarat & Ketentuan</Link> dan <Link href="/privacy" className="text-emerald-600 hover:underline">Kebijakan Privasi</Link>
                          </FormLabel>
                          <FormMessage />
                        </div>
                      </FormItem>
                    )}
                  />

                  <Button type="submit" className="w-full h-12 bg-amber-500 hover:bg-amber-600 text-slate-900 font-bold text-lg shadow-lg shadow-amber-900/10" disabled={isLoading}>
                    {isLoading ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Memproses...
                      </>
                    ) : (
                      "Daftar Perusahaan"
                    )}
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>

          <div className="text-center text-sm text-slate-600 mt-6">
            Sudah punya akun?{" "}
            <Link href="/login" className="font-bold text-emerald-700 hover:underline">
              Masuk disini
            </Link>
          </div>
          
          <div className="text-center mt-4">
            <Link href="/register" className="text-sm text-slate-500 hover:text-emerald-600 transition-colors">
              Mencari pekerjaan? Daftar sebagai Pencari Kerja
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
