"use client";

import { motion } from "motion/react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Image from "next/image";
import { siteConfig } from "@/config/site.config";
import { Separator } from "@/components/ui/separator";

export function AboutContent() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="space-y-8"
    >
      <Card className="relative bg-gradient-to-br from-background/80 to-background/40 backdrop-blur-sm border-0 overflow-hidden">
        <CardHeader className="relative z-10 flex flex-col items-center justify-center gap-4 pt-8 pb-2">
          <div className="relative w-48 h-48 overflow-hidden border-4 border-primary shadow-xl bg-background rounded-2xl">
            <Image
              src={siteConfig.author_img}
              alt={`${siteConfig.author} profile`}
              width={192}
              height={192}
              className="object-cover w-full h-full"
              priority
            />
            {/* SaaS-style background effect */}
            <div className="absolute inset-0 pointer-events-none z-0">
              <div className="absolute -top-16 left-1/2 -translate-x-1/2 w-[340px] h-[340px] bg-gradient-radial from-primary/30 to-transparent rounded-lg blur-2xl opacity-40 dark:opacity-60" />
              <div className="absolute bottom-0 right-0 w-[180px] h-[180px] bg-gradient-to-br from-secondary/30 to-transparent rounded-lg blur-xl opacity-30 dark:opacity-50" />
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4 relative z-10">
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-primary mb-2 opacity-90">
              Personal Introduction
            </h3>
          </div>
          <p className="text-muted-foreground leading-relaxed">
            <p className="text-muted-foreground leading-relaxed">
              Hi, I&apos;m Bui Duc Tri—a passionate full-stack developer and
              SaaS enthusiast dedicated to building modern, scalable web
              applications. With a strong foundation in TypeScript, React, and
              Next.js NestJS, I thrive on transforming ideas into beautiful,
              performant products that delight users and drive business growth.
            </p>
            Hi, I&apos;m Bui Duc Tri—a passionate full-stack developer and SaaS
            enthusiast dedicated to building modern, scalable web applications.
            With a strong foundation in TypeScript, React, and Next.js NestJS, I
            thrive on transforming ideas into beautiful, performant products
            that delight users and drive business growth.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            My journey in tech began with a curiosity for how things work and a
            drive to solve real-world problems. Over the years, I&apos;ve
            collaborated with startups and global teams, delivering robust
            solutions in e-commerce, productivity, and developer tooling. I
            believe in clean code, thoughtful design, and continuous learning.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            When I&apos;m not coding, you&apos;ll find me exploring new
            frameworks, contributing to open source, or sharing insights with
            the developer community. Let&apos;s connect and build something
            amazing together!
          </p>
          <Separator />
          {/* Experience */}
          <div className="mt-8">
            <h3 className="text-lg font-semibold text-primary mb-2 opacity-90">
              Experience
            </h3>
            <div className="space-y-2">
              <div>
                <span className="font-medium text-sm text-muted-foreground/80">
                  Viec.Co Cooperation
                  <span className="text-base opacity-80">
                    {""} Full-stack Developer - Talent Intern
                  </span>
                </span>
                <span className="text-base opacity-80 block mt-2">
                  {""} July 2025 - September 2025
                </span>
              </div>
              <div>
                <span className="font-medium text-sm text-muted-foreground/80">
                  Hopper Solutions and Education
                  <span className="text-base opacity-80">
                    {""} Full-stack Developer - Freelance
                  </span>
                </span>
                <span className="text-base opacity-80 block mt-2">
                  {""} February 2025 - June 2025
                </span>
              </div>
              <div>
                <span className="font-medium text-sm text-muted-foreground/80">
                  Unicourse
                  <span className="text-base opacity-80">
                    {""} Backend Developer
                  </span>
                </span>
                <span className="text-base opacity-80 block mt-2">
                  {""} February 2024 - December 2024
                </span>
              </div>
              <div>
                <span className="font-medium text-sm text-muted-foreground/80">
                  FPT Software
                  <span className="text-base opacity-80">
                    {""} Frontend Developer - Intern
                  </span>
                </span>
                <span className="text-base opacity-80 block mt-2">
                  {""} July 2023 - December 2023
                </span>
              </div>
            </div>
          </div>
          <Separator />
          <div className="mt-8">
            <h3 className="text-lg font-semibold text-primary mb-2 opacity-90">
              Tech Stack
            </h3>
            <div className="space-y-2">
              <div>
                <span className="font-medium text-sm text-muted-foreground/80">
                  Frameworks:
                </span>{" "}
                <span className="text-base opacity-80">
                  Next.js, React, NestJS, Express
                </span>
              </div>
              <div>
                <span className="font-medium text-sm text-muted-foreground/80">
                  Databases:
                </span>{" "}
                <span className="text-base opacity-80">
                  Redis, MySQL, PostgreSQL, Firebase, MongoDB
                </span>
              </div>
              <div>
                <span className="font-medium text-sm text-muted-foreground/80">
                  Others:
                </span>{" "}
                <span className="text-base opacity-80">
                  Docker, Kubernetes, Nginx, Linux, Networking
                </span>
              </div>
              <div>
                <span className="font-medium text-sm text-muted-foreground/80">
                  Tech Skills:
                </span>{" "}
                <span className="text-base opacity-80">
                  Distributed System, System Scaling, Microservices, Clean-Code
                </span>
              </div>
            </div>
          </div>
          <Separator />

          <div className="mt-8">
            <h3 className="text-lg font-semibold text-primary mb-2 opacity-90">
              Education
            </h3>
            <div className="space-y-2">
              <div>
                <span className="font-medium text-sm text-muted-foreground/80">
                  University:
                </span>
                <span className="text-base opacity-80">
                  {""} FPT University, Ho Chi Minh City, Vietnam
                </span>
              </div>
              <div>
                <span className="font-medium text-sm text-muted-foreground/80">
                  Degree:
                </span>
                <span className="text-base opacity-80">
                  {""} Bachelor of Science in Computer Science
                </span>
              </div>
              <div>
                <span className="font-medium text-sm text-muted-foreground/80">
                  Graduation Year:
                </span>
                <span className="text-base opacity-80">{""} 2024</span>
              </div>
              <div>
                <span className="font-medium text-sm text-muted-foreground/80">
                  GPA:
                </span>
                <span className="text-base opacity-80">{""} 3.33</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
