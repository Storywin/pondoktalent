"use client";

import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { MapPin, Briefcase, Clock, Building2, ArrowRight, Bookmark } from "lucide-react";
import Link from "next/link";

interface JobProps {
  id: string;
  title: string;
  company: string;
  location: string;
  type: string;
  salary: string;
  logo?: string;
  postedAt: string;
  tags: string[];
}

export function JobCard({ job }: { job: JobProps }) {
  return (
    <motion.div
      whileHover={{ y: -8, scale: 1.02 }}
      transition={{ type: "spring", stiffness: 300 }}
      className="group relative"
    >
      <div className="absolute -inset-0.5 bg-gradient-to-r from-emerald-500 to-amber-500 rounded-xl opacity-0 group-hover:opacity-100 blur transition duration-500"></div>
      <Card className="relative h-full border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300">
        <CardHeader className="p-6 pb-4">
          <div className="flex justify-between items-start gap-4">
            <div className="flex items-center gap-4">
              <div className="h-14 w-14 rounded-xl bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center border border-slate-200 shadow-inner">
                {job.logo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={job.logo} alt={job.company} className="h-10 w-10 object-contain" />
                ) : (
                  <Building2 className="h-7 w-7 text-slate-400" />
                )}
              </div>
              <div>
                <h3 className="font-bold text-lg text-slate-900 group-hover:text-emerald-700 transition-colors line-clamp-1">
                  {job.title}
                </h3>
                <p className="text-sm font-medium text-slate-500 flex items-center gap-1">
                  {job.company}
                </p>
              </div>
            </div>
            <Button variant="ghost" size="icon" className="text-slate-400 hover:text-amber-500 -mt-2 -mr-2">
              <Bookmark className="h-5 w-5" />
            </Button>
          </div>
        </CardHeader>
        
        <CardContent className="p-6 pt-0 space-y-4">
          <div className="flex flex-wrap gap-2 mb-4">
            {job.tags.map((tag, index) => (
              <Badge key={index} variant="secondary" className="bg-slate-100 text-slate-600 hover:bg-emerald-50 hover:text-emerald-700 border-transparent transition-colors text-xs font-normal">
                {tag}
              </Badge>
            ))}
          </div>
          
          <div className="space-y-2 text-sm text-slate-500">
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-emerald-500" />
              <span>{job.location}</span>
            </div>
            <div className="flex items-center gap-2">
              <Briefcase className="h-4 w-4 text-amber-500" />
              <span>{job.type}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-blue-500" />
              <span>{job.postedAt}</span>
            </div>
          </div>
          
          <div className="pt-2">
            <p className="font-semibold text-emerald-700">{job.salary}</p>
          </div>
        </CardContent>
        
        <CardFooter className="p-6 pt-0">
          <Link href={`/jobs/${job.id}`} className="w-full">
            <Button className="w-full bg-slate-900 hover:bg-emerald-700 text-white transition-all group-hover:shadow-lg group-hover:shadow-emerald-500/20">
              Lihat Detail
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </CardFooter>
      </Card>
    </motion.div>
  );
}
