import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Clock, Loader2, Mail, MapPin, Phone, Send } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import { useSubmitContactMessage } from "../hooks/useQueries";

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } };
const stagger = { visible: { transition: { staggerChildren: 0.1 } } };

export default function ContactPage() {
  const submitMutation = useSubmitContactMessage();
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleField = (field: string, value: string) =>
    setForm((p) => ({ ...p, [field]: value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error("Please fill all required fields");
      return;
    }
    try {
      await submitMutation.mutateAsync({
        name: form.name,
        email: form.email,
        phone: form.phone,
        message: form.message,
      });
      setSubmitted(true);
      toast.success("Message sent! We'll get back to you soon.");
      setForm({ name: "", email: "", phone: "", message: "" });
    } catch {
      toast.error("Failed to send message. Please try again.");
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        {/* Header */}
        <section className="gradient-navy py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div initial="hidden" animate="visible" variants={stagger}>
              <motion.span
                variants={fadeUp}
                className="text-gold font-body font-semibold text-sm tracking-widest uppercase block mb-3"
              >
                Get In Touch
              </motion.span>
              <motion.h1
                variants={fadeUp}
                className="font-display text-4xl sm:text-5xl font-bold text-white mb-3"
              >
                Contact Us
              </motion.h1>
              <motion.p
                variants={fadeUp}
                className="font-body text-lg text-white/70 max-w-xl mx-auto"
              >
                Have a question or want to work with us? We&apos;d love to hear
                from you.
              </motion.p>
            </motion.div>
          </div>
        </section>

        {/* Contact Content */}
        <section className="section-padding bg-secondary/30">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-5 gap-8">
              {/* Contact Info */}
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={stagger}
                className="lg:col-span-2 space-y-4"
              >
                <motion.div variants={fadeUp}>
                  <h2 className="font-display text-2xl font-bold text-navy mb-6">
                    Our Office
                  </h2>
                </motion.div>

                {[
                  {
                    icon: MapPin,
                    title: "Address",
                    content: "Agra, Uttar Pradesh, India",
                    href: undefined,
                  },
                  {
                    icon: Phone,
                    title: "Phone",
                    content: "+91-9258688479",
                    href: "tel:+919258688479",
                  },
                  {
                    icon: Mail,
                    title: "Email",
                    content: "hirenives555@gmail.com",
                    href: "mailto:hirenives555@gmail.com",
                  },
                  {
                    icon: Clock,
                    title: "Working Hours",
                    content: "Mon–Sat: 9 AM – 6 PM",
                    href: undefined,
                  },
                ].map((item) => (
                  <motion.div key={item.title} variants={fadeUp}>
                    <Card className="border-border hover:border-gold transition-colors">
                      <CardContent className="p-5 flex items-start gap-4">
                        <div className="h-10 w-10 bg-gold/10 rounded-xl flex items-center justify-center shrink-0">
                          <item.icon className="h-5 w-5 text-gold" />
                        </div>
                        <div>
                          <p className="font-body text-xs text-muted-foreground uppercase tracking-wider mb-0.5">
                            {item.title}
                          </p>
                          {item.href ? (
                            <a
                              href={item.href}
                              className="font-body font-medium text-navy hover:text-gold transition-colors"
                            >
                              {item.content}
                            </a>
                          ) : (
                            <p className="font-body font-medium text-navy">
                              {item.content}
                            </p>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}

                <motion.div variants={fadeUp}>
                  <Card className="border-border bg-navy text-white">
                    <CardContent className="p-6">
                      <h3 className="font-display font-bold text-lg mb-2">
                        Quick Inquiry
                      </h3>
                      <p className="font-body text-white/70 text-sm mb-4">
                        For immediate assistance, call us directly or send a
                        WhatsApp message.
                      </p>
                      <a
                        href="https://wa.me/919258688479"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block"
                      >
                        <Button className="bg-gold text-[oklch(0.15_0.04_245)] hover:opacity-90 font-body font-semibold w-full">
                          WhatsApp Us
                        </Button>
                      </a>
                    </CardContent>
                  </Card>
                </motion.div>
              </motion.div>

              {/* Contact Form */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="lg:col-span-3"
              >
                <Card className="border-border shadow-navy">
                  <CardContent className="p-8">
                    {submitted ? (
                      <div className="text-center py-8">
                        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                          <Send className="h-8 w-8 text-green-600" />
                        </div>
                        <h3 className="font-display text-2xl font-bold text-navy mb-2">
                          Message Sent!
                        </h3>
                        <p className="font-body text-muted-foreground mb-6">
                          Thank you for reaching out. Our team will contact you
                          within 24 hours.
                        </p>
                        <Button
                          onClick={() => setSubmitted(false)}
                          className="bg-navy text-white font-body"
                        >
                          Send Another Message
                        </Button>
                      </div>
                    ) : (
                      <>
                        <h2 className="font-display text-2xl font-bold text-navy mb-6">
                          Send a Message
                        </h2>
                        <form onSubmit={handleSubmit} className="space-y-4">
                          <div className="grid sm:grid-cols-2 gap-4">
                            <div>
                              <Label className="font-body text-sm mb-1.5 block">
                                Full Name{" "}
                                <span className="text-destructive">*</span>
                              </Label>
                              <Input
                                value={form.name}
                                onChange={(e) =>
                                  handleField("name", e.target.value)
                                }
                                placeholder="Rahul Sharma"
                                required
                                className="font-body"
                              />
                            </div>
                            <div>
                              <Label className="font-body text-sm mb-1.5 block">
                                Email{" "}
                                <span className="text-destructive">*</span>
                              </Label>
                              <Input
                                type="email"
                                value={form.email}
                                onChange={(e) =>
                                  handleField("email", e.target.value)
                                }
                                placeholder="rahul@example.com"
                                required
                                className="font-body"
                              />
                            </div>
                          </div>
                          <div>
                            <Label className="font-body text-sm mb-1.5 block">
                              Phone
                            </Label>
                            <Input
                              type="tel"
                              value={form.phone}
                              onChange={(e) =>
                                handleField("phone", e.target.value)
                              }
                              placeholder="+91 9999999999"
                              className="font-body"
                            />
                          </div>
                          <div>
                            <Label className="font-body text-sm mb-1.5 block">
                              Message{" "}
                              <span className="text-destructive">*</span>
                            </Label>
                            <Textarea
                              value={form.message}
                              onChange={(e) =>
                                handleField("message", e.target.value)
                              }
                              placeholder="Tell us how we can help you..."
                              required
                              className="font-body min-h-[140px]"
                            />
                          </div>
                          <Button
                            type="submit"
                            size="lg"
                            disabled={submitMutation.isPending}
                            className="w-full bg-navy text-white hover:bg-navy-dark font-body font-semibold"
                          >
                            {submitMutation.isPending ? (
                              <Loader2 className="h-4 w-4 animate-spin mr-2" />
                            ) : (
                              <Send className="h-4 w-4 mr-2" />
                            )}
                            {submitMutation.isPending
                              ? "Sending..."
                              : "Send Message"}
                          </Button>
                        </form>
                      </>
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
