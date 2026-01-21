'use client';

import { CheckCircle2, User, Target, Heart } from 'lucide-react';

export function AboutSection() {
    const values = [
        {
            icon: <Target className="h-6 w-6 text-purple-600" />,
            title: "Our Mission",
            description: "To bridge the gap between talented students and world-class organizations through meaningful internships."
        },
        {
            icon: <Heart className="h-6 w-6 text-pink-600" />,
            title: "Our Values",
            description: "We believe in transparency, growth, and equal opportunity for every aspiring professional."
        },
        {
            icon: <User className="h-6 w-6 text-blue-600" />,
            title: "For Students",
            description: "Empowering the next generation of leaders with the tools and opportunities they need to succeed."
        }
    ];

    return (
        <section id="about" className="py-24 bg-background relative overflow-hidden">
            {/* Background Elements */}
            <div className="absolute top-0 right-0 -z-10 h-[500px] w-[500px] rounded-full bg-purple-500/10 blur-[100px]" />
            <div className="absolute bottom-0 left-0 -z-10 h-[500px] w-[500px] rounded-full bg-blue-500/10 blur-[100px]" />

            <div className="container px-4 md:px-6">
                <div className="grid gap-12 lg:grid-cols-2 lg:gap-8 items-center">
                    <div className="space-y-6">
                        <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                            Empowering Your <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">Career Journey</span>
                        </h2>
                        <p className="text-lg text-muted-foreground leading-relaxed">
                            InternHub was founded with a simple yet powerful vision: to make the internship search process seamless, transparent, and effective for everyone.
                        </p>
                        <p className="text-lg text-muted-foreground leading-relaxed">
                            We understand that the first step in a career is often the hardest. That's why we've built a platform that not only connects you with opportunities but also helps you grow into the professional you aspire to be.
                        </p>

                        <div className="space-y-4 pt-4">
                            {[
                                "Verified Companies & Startups",
                                "Direct Application Process",
                                "Career Guidance & Support",
                                "Skill-based Matching"
                            ].map((item, index) => (
                                <div key={index} className="flex items-center space-x-3">
                                    <CheckCircle2 className="h-5 w-5 text-green-500" />
                                    <span className="text-base font-medium">{item}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="grid gap-6 sm:grid-cols-1">
                        <div className="grid gap-6">
                            {values.map((value, index) => (
                                <div
                                    key={index}
                                    className="group relative overflow-hidden rounded-2xl border bg-card p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
                                >
                                    <div className="flex items-start space-x-4">
                                        <div className="rounded-full bg-muted p-3 group-hover:bg-background transition-colors">
                                            {value.icon}
                                        </div>
                                        <div className="space-y-2">
                                            <h3 className="font-bold text-xl">{value.title}</h3>
                                            <p className="text-muted-foreground">
                                                {value.description}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
