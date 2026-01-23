import { motion } from "framer-motion";
import { Linkedin, Instagram } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const generateMembers = (count: number, prefix: string) => {
  const roles = ["Core Member", "Executive Member", "Team Member", "Volunteer", "Coordinator"];
  const images = [
    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face",
    "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop&crop=face",
    "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop&crop=face",
    "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop&crop=face",
    "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face",
    "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&h=200&fit=crop&crop=face",
    "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200&h=200&fit=crop&crop=face",
    "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&h=200&fit=crop&crop=face",
    "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=200&h=200&fit=crop&crop=face",
    "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=200&h=200&fit=crop&crop=face",
  ];
  return Array.from({ length: count }, (_, i) => ({
    name: `${prefix} Member ${i + 1}`,
    role: roles[i % roles.length],
    image: images[i % images.length],
    linkedin: "#",
    instagram: "#",
  }));
};

const positionHolders = [
  { name: "Manish Kumar", role: "Chairperson", image: "https://res.cloudinary.com/djg8jw0nt/image/upload/v1769103877/IMG-20260121-WA0019_-_Prashant_Sharma_vsbrmx.jpg", linkedin: "#", instagram: "#" },
  { name: "Himanshu Yadav", role: "Vice-Chairperson", image: "https://res.cloudinary.com/djg8jw0nt/image/upload/v1769150407/Picsart_26-01-19_22-10-04-887_-_Himanshu_Yadav_rhtb8f.jpg", linkedin: "#", instagram: "#" },
  { name: "Chaitanya Raj", role: "Vice-Chairperson", image: "https://res.cloudinary.com/djg8jw0nt/image/upload/v1768938420/IMG_20251223_153811_-_Chaitanya_Raj_1_wbfuyv.jpg", linkedin: "#", instagram: "#" },
  { name: "Rojita Gurung", role: "Vice-Chairperosn", image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop&crop=face", linkedin: "#", instagram: "#" },
  { name: "Akarsh Singh", role: "Secretary", image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face", linkedin: "#", instagram: "#" },
  { name: "Mansi Upadhyay", role: "Secretary", image: "https://res.cloudinary.com/djg8jw0nt/image/upload/v1769150397/IMG_20260115_195320_-_MANSI_UPADHYAY_oxfeer.jpg", linkedin: "#", instagram: "#" },
  { name: "Aman Patel", role: "Secretary", image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200&h=200&fit=crop&crop=face", linkedin: "#", instagram: "#" },
  { name: "Harsh Bansal", role: "Secretary", image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&h=200&fit=crop&crop=face", linkedin: "#", instagram: "#" },
  { name: "Arav Prajapati", role: "Vice-Secretary", image: "https://res.cloudinary.com/djg8jw0nt/image/upload/v1769165586/1740138088503_-_Arav_Prajapati_dy1j0g.jpg", linkedin: "#", instagram: "#" },
  { name: "Tanush Hirwani", role: "Vice-Secretary", image: "https://res.cloudinary.com/djg8jw0nt/image/upload/v1768938788/8100ec9c-8d3a-4fc7-9fa8-01031a543851_1_-_Tanush_Hirwani_qaouji.jpg", linkedin: "#", instagram: "#" },
  { name: "Maheek Nand Rai", role: "Vice-Secretary", image: "https://res.cloudinary.com/djg8jw0nt/image/upload/v1769150378/1000016941_-_Maaheek_Nand_Rai_xv885u.jpg", linkedin: "#", instagram: "#" },
  { name: "Prashant Sharma", role: "Treasurer", image: "https://res.cloudinary.com/djg8jw0nt/image/upload/v1768937201/IMG-20250822-WA0001_-_Prashant_Sharma_lvxkdk.jpg", linkedin: "#", instagram: "#" },
  { name: "Akanksha Dubey", role: "Treasurer", image: "https://res.cloudinary.com/djg8jw0nt/image/upload/v1769150386/IMG-20250730-WA0041_-_Akanksha_Dubey_goi3wa.jpg", linkedin: "#", instagram: "#" },
  { name: "Manoj Kannojiya", role: "Treasurer", image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=200&h=200&fit=crop&crop=face", linkedin: "#", instagram: "#" },
  { name: "Priya Singh", role: "Technical-Head", image: "https://res.cloudinary.com/djg8jw0nt/image/upload/v1769150403/photo_-_Priya_Singh_wzktfy.jpg", linkedin: "#", instagram: "#" },
  { name: "Vaisnavi Singh", role: "Technical-Head", image: "https://res.cloudinary.com/djg8jw0nt/image/upload/v1769152104/WhatsApp_Image_2026-01-23_at_12.37.54_PM_xh3wsb.jpg", linkedin: "#", instagram: "#" },
  { name: "Richa Mishra", role: "Content and Editorial Head", image: "https://images.unsplash.com/photo-1463453091185-61582044d556?w=200&h=200&fit=crop&crop=face", linkedin: "#", instagram: "#" },
  { name: "Fatima Zehra", role: "Content and Editorial Head", image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=200&h=200&fit=crop&crop=face", linkedin: "#", instagram: "#" },
  { name: "Himanshu Tripathi", role: "Sponsors And PR Head", image: "https://res.cloudinary.com/djg8jw0nt/image/upload/v1769152581/581724217_18098761081753442_1317926488398266393_n_y0ii4a.jpg", linkedin: "#", instagram: "#" },
  { name: "Shushant Tiwari", role: "Sponsors and PR Head", image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&h=200&fit=crop&crop=face", linkedin: "#", instagram: "#" },
  { name: "Neha Upadhyay", role: "Management Head", image: "https://res.cloudinary.com/djg8jw0nt/image/upload/v1769152434/591152381_18304099891252364_2389554466688376296_n_rovgbx.jpg", linkedin: "#", instagram: "#" },
  { name: "Aditya Singh", role: "Management Head", image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=200&h=200&fit=crop&crop=face", linkedin: "#", instagram: "#" },
  { name: "Taukin Alam", role: "Media and Alumni Relation", image: "https://images.unsplash.com/photo-1507591064344-4c6ce005b128?w=200&h=200&fit=crop&crop=face", linkedin: "#", instagram: "#" },
  { name: "Abhilasha Mishra", role: "Media and Alumni Relation", image: "https://res.cloudinary.com/djg8jw0nt/image/upload/v1769150380/Abhi_-_Abhilasha_Mishra_xqzqih.png", linkedin: "#", instagram: "#" },
];



const teamData = {
  "final-year": { label: "Final Year", members: [
    { name: "Manish Kumar", role: "Chairperson", image: "https://res.cloudinary.com/djg8jw0nt/image/upload/v1769103877/IMG-20260121-WA0019_-_Prashant_Sharma_vsbrmx.jpg", linkedin: "#", instagram: "#" },
  { name: "Himanshu Yadav", role: "Vice-Chairperson", image: "https://res.cloudinary.com/djg8jw0nt/image/upload/v1769150407/Picsart_26-01-19_22-10-04-887_-_Himanshu_Yadav_rhtb8f.jpg", linkedin: "#", instagram: "#" },
  { name: "Chaitanya Raj", role: "Vice-Chairperson", image: "https://res.cloudinary.com/djg8jw0nt/image/upload/v1768938420/IMG_20251223_153811_-_Chaitanya_Raj_1_wbfuyv.jpg", linkedin: "#", instagram: "#" },
  { name: "Rojita Gurung", role: "Vice-Chairperosn", image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop&crop=face", linkedin: "#", instagram: "#" },
  { name: "Akarsh Singh", role: "Secretary", image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face", linkedin: "#", instagram: "#" },
  { name: "Mansi Upadhyay", role: "Secretary", image: "https://res.cloudinary.com/djg8jw0nt/image/upload/v1769150397/IMG_20260115_195320_-_MANSI_UPADHYAY_oxfeer.jpg", linkedin: "#", instagram: "#" },
  { name: "Aman Patel", role: "Secretary", image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200&h=200&fit=crop&crop=face", linkedin: "#", instagram: "#" },
  { name: "Harsh Bansal", role: "Secretary", image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&h=200&fit=crop&crop=face", linkedin: "#", instagram: "#" },
  { name: "Arav Prajapati", role: "Vice-Secretary", image: "https://res.cloudinary.com/djg8jw0nt/image/upload/v1769165586/1740138088503_-_Arav_Prajapati_dy1j0g.jpg", linkedin: "#", instagram: "#" },
  { name: "Tanush Hirwani", role: "Vice-Secretary", image: "https://res.cloudinary.com/djg8jw0nt/image/upload/v1768938788/8100ec9c-8d3a-4fc7-9fa8-01031a543851_1_-_Tanush_Hirwani_qaouji.jpg", linkedin: "#", instagram: "#" },
  { name: "Maheek Nand Rai", role: "Vice-Secretary", image: "https://res.cloudinary.com/djg8jw0nt/image/upload/v1769150378/1000016941_-_Maaheek_Nand_Rai_xv885u.jpg", linkedin: "#", instagram: "#" },
  { name: "Prashant Sharma", role: "Treasurer", image: "https://res.cloudinary.com/djg8jw0nt/image/upload/v1768937201/IMG-20250822-WA0001_-_Prashant_Sharma_lvxkdk.jpg", linkedin: "#", instagram: "#" },
  { name: "Akanksha Dubey", role: "Treasurer", image: "https://res.cloudinary.com/djg8jw0nt/image/upload/v1769150386/IMG-20250730-WA0041_-_Akanksha_Dubey_goi3wa.jpg", linkedin: "#", instagram: "#" },
  { name: "Manoj Kannojiya", role: "Treasurer", image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=200&h=200&fit=crop&crop=face", linkedin: "#", instagram: "#" },
  { name: "Priya Singh", role: "Technical-Head", image: "https://res.cloudinary.com/djg8jw0nt/image/upload/v1769150403/photo_-_Priya_Singh_wzktfy.jpg", linkedin: "#", instagram: "#" },
  { name: "Vaisnavi Singh", role: "Technical-Head", image: "https://res.cloudinary.com/djg8jw0nt/image/upload/v1769152104/WhatsApp_Image_2026-01-23_at_12.37.54_PM_xh3wsb.jpg", linkedin: "#", instagram: "#" },
  { name: "Richa Mishra", role: "Content and Editorial Head", image: "https://images.unsplash.com/photo-1463453091185-61582044d556?w=200&h=200&fit=crop&crop=face", linkedin: "#", instagram: "#" },
  { name: "Fatima Zehra", role: "Content and Editorial Head", image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=200&h=200&fit=crop&crop=face", linkedin: "#", instagram: "#" },
  { name: "Himanshu Tripathi", role: "Sponsors And PR Head", image: "https://res.cloudinary.com/djg8jw0nt/image/upload/v1769152581/581724217_18098761081753442_1317926488398266393_n_y0ii4a.jpg", linkedin: "#", instagram: "#" },
  { name: "Shushant Tiwari", role: "Sponsors and PR Head", image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&h=200&fit=crop&crop=face", linkedin: "#", instagram: "#" },
  { name: "Neha Upadhyay", role: "Management Head", image: "https://res.cloudinary.com/djg8jw0nt/image/upload/v1769152434/591152381_18304099891252364_2389554466688376296_n_rovgbx.jpg", linkedin: "#", instagram: "#" },
  { name: "Aditya Singh", role: "Management Head", image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=200&h=200&fit=crop&crop=face", linkedin: "#", instagram: "#" },
  { name: "Taukin Alam", role: "Media and Alumni Relation", image: "https://images.unsplash.com/photo-1507591064344-4c6ce005b128?w=200&h=200&fit=crop&crop=face", linkedin: "#", instagram: "#" },
  { name: "Abhilasha Mishra", role: "Media and Alumni Relation", image: "https://res.cloudinary.com/djg8jw0nt/image/upload/v1769150380/Abhi_-_Abhilasha_Mishra_xqzqih.png", linkedin: "#", instagram: "#" },

  ] },
  "third-year": { label: "Third Year", members: [
     { name: "Manish Kumar", role: "Chairperson", image: "https://res.cloudinary.com/djg8jw0nt/image/upload/v1769103877/IMG-20260121-WA0019_-_Prashant_Sharma_vsbrmx.jpg", linkedin: "#", instagram: "#" },
  { name: "Himanshu Yadav", role: "Vice-Chairperson", image: "https://res.cloudinary.com/djg8jw0nt/image/upload/v1769150407/Picsart_26-01-19_22-10-04-887_-_Himanshu_Yadav_rhtb8f.jpg", linkedin: "#", instagram: "#" },
  { name: "Chaitanya Raj", role: "Vice-Chairperson", image: "https://res.cloudinary.com/djg8jw0nt/image/upload/v1768938420/IMG_20251223_153811_-_Chaitanya_Raj_1_wbfuyv.jpg", linkedin: "#", instagram: "#" },
  { name: "Rojita Gurung", role: "Vice-Chairperosn", image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop&crop=face", linkedin: "#", instagram: "#" },
  { name: "Akarsh Singh", role: "Secretary", image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face", linkedin: "#", instagram: "#" },
  { name: "Mansi Upadhyay", role: "Secretary", image: "https://res.cloudinary.com/djg8jw0nt/image/upload/v1769150397/IMG_20260115_195320_-_MANSI_UPADHYAY_oxfeer.jpg", linkedin: "#", instagram: "#" },
  { name: "Aman Patel", role: "Secretary", image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200&h=200&fit=crop&crop=face", linkedin: "#", instagram: "#" },
  { name: "Harsh Bansal", role: "Secretary", image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&h=200&fit=crop&crop=face", linkedin: "#", instagram: "#" },
  { name: "Arav Prajapati", role: "Vice-Secretary", image: "https://res.cloudinary.com/djg8jw0nt/image/upload/v1769165586/1740138088503_-_Arav_Prajapati_dy1j0g.jpg", linkedin: "#", instagram: "#" },
  { name: "Tanush Hirwani", role: "Vice-Secretary", image: "https://res.cloudinary.com/djg8jw0nt/image/upload/v1768938788/8100ec9c-8d3a-4fc7-9fa8-01031a543851_1_-_Tanush_Hirwani_qaouji.jpg", linkedin: "#", instagram: "#" },
  { name: "Maheek Nand Rai", role: "Vice-Secretary", image: "https://res.cloudinary.com/djg8jw0nt/image/upload/v1769150378/1000016941_-_Maaheek_Nand_Rai_xv885u.jpg", linkedin: "#", instagram: "#" },
  { name: "Prashant Sharma", role: "Treasurer", image: "https://res.cloudinary.com/djg8jw0nt/image/upload/v1768937201/IMG-20250822-WA0001_-_Prashant_Sharma_lvxkdk.jpg", linkedin: "#", instagram: "#" },
  { name: "Akanksha Dubey", role: "Treasurer", image: "https://res.cloudinary.com/djg8jw0nt/image/upload/v1769150386/IMG-20250730-WA0041_-_Akanksha_Dubey_goi3wa.jpg", linkedin: "#", instagram: "#" },
  { name: "Manoj Kannojiya", role: "Treasurer", image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=200&h=200&fit=crop&crop=face", linkedin: "#", instagram: "#" },
  { name: "Priya Singh", role: "Technical-Head", image: "https://res.cloudinary.com/djg8jw0nt/image/upload/v1769150403/photo_-_Priya_Singh_wzktfy.jpg", linkedin: "#", instagram: "#" },
  { name: "Vaisnavi Singh", role: "Technical-Head", image: "https://res.cloudinary.com/djg8jw0nt/image/upload/v1769152104/WhatsApp_Image_2026-01-23_at_12.37.54_PM_xh3wsb.jpg", linkedin: "#", instagram: "#" },
  { name: "Richa Mishra", role: "Content and Editorial Head", image: "https://images.unsplash.com/photo-1463453091185-61582044d556?w=200&h=200&fit=crop&crop=face", linkedin: "#", instagram: "#" },
  { name: "Fatima Zehra", role: "Content and Editorial Head", image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=200&h=200&fit=crop&crop=face", linkedin: "#", instagram: "#" },
  { name: "Himanshu Tripathi", role: "Sponsors And PR Head", image: "https://res.cloudinary.com/djg8jw0nt/image/upload/v1769152581/581724217_18098761081753442_1317926488398266393_n_y0ii4a.jpg", linkedin: "#", instagram: "#" },
  { name: "Shushant Tiwari", role: "Sponsors and PR Head", image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&h=200&fit=crop&crop=face", linkedin: "#", instagram: "#" },
  { name: "Neha Upadhyay", role: "Management Head", image: "https://res.cloudinary.com/djg8jw0nt/image/upload/v1769152434/591152381_18304099891252364_2389554466688376296_n_rovgbx.jpg", linkedin: "#", instagram: "#" },
  { name: "Aditya Singh", role: "Management Head", image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=200&h=200&fit=crop&crop=face", linkedin: "#", instagram: "#" },
  { name: "Taukin Alam", role: "Media and Alumni Relation", image: "https://images.unsplash.com/photo-1507591064344-4c6ce005b128?w=200&h=200&fit=crop&crop=face", linkedin: "#", instagram: "#" },
  { name: "Abhilasha Mishra", role: "Media and Alumni Relation", image: "https://res.cloudinary.com/djg8jw0nt/image/upload/v1769150380/Abhi_-_Abhilasha_Mishra_xqzqih.png", linkedin: "#", instagram: "#" },
  ] },
  "sophomore-year": { label: "Sophomore Year", members: [
     { name: "Manish Kumar", role: "Chairperson", image: "https://res.cloudinary.com/djg8jw0nt/image/upload/v1769103877/IMG-20260121-WA0019_-_Prashant_Sharma_vsbrmx.jpg", linkedin: "#", instagram: "#" },
  { name: "Himanshu Yadav", role: "Vice-Chairperson", image: "https://res.cloudinary.com/djg8jw0nt/image/upload/v1769150407/Picsart_26-01-19_22-10-04-887_-_Himanshu_Yadav_rhtb8f.jpg", linkedin: "#", instagram: "#" },
  { name: "Chaitanya Raj", role: "Vice-Chairperson", image: "https://res.cloudinary.com/djg8jw0nt/image/upload/v1768938420/IMG_20251223_153811_-_Chaitanya_Raj_1_wbfuyv.jpg", linkedin: "#", instagram: "#" },
  { name: "Rojita Gurung", role: "Vice-Chairperosn", image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop&crop=face", linkedin: "#", instagram: "#" },
  { name: "Akarsh Singh", role: "Secretary", image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face", linkedin: "#", instagram: "#" },
  { name: "Mansi Upadhyay", role: "Secretary", image: "https://res.cloudinary.com/djg8jw0nt/image/upload/v1769150397/IMG_20260115_195320_-_MANSI_UPADHYAY_oxfeer.jpg", linkedin: "#", instagram: "#" },
  { name: "Aman Patel", role: "Secretary", image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200&h=200&fit=crop&crop=face", linkedin: "#", instagram: "#" },
  { name: "Harsh Bansal", role: "Secretary", image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&h=200&fit=crop&crop=face", linkedin: "#", instagram: "#" },
  { name: "Arav Prajapati", role: "Vice-Secretary", image: "https://res.cloudinary.com/djg8jw0nt/image/upload/v1769165586/1740138088503_-_Arav_Prajapati_dy1j0g.jpg", linkedin: "#", instagram: "#" },
  { name: "Tanush Hirwani", role: "Vice-Secretary", image: "https://res.cloudinary.com/djg8jw0nt/image/upload/v1768938788/8100ec9c-8d3a-4fc7-9fa8-01031a543851_1_-_Tanush_Hirwani_qaouji.jpg", linkedin: "#", instagram: "#" },
  { name: "Maheek Nand Rai", role: "Vice-Secretary", image: "https://res.cloudinary.com/djg8jw0nt/image/upload/v1769150378/1000016941_-_Maaheek_Nand_Rai_xv885u.jpg", linkedin: "#", instagram: "#" },
  { name: "Prashant Sharma", role: "Treasurer", image: "https://res.cloudinary.com/djg8jw0nt/image/upload/v1768937201/IMG-20250822-WA0001_-_Prashant_Sharma_lvxkdk.jpg", linkedin: "#", instagram: "#" },
  { name: "Akanksha Dubey", role: "Treasurer", image: "https://res.cloudinary.com/djg8jw0nt/image/upload/v1769150386/IMG-20250730-WA0041_-_Akanksha_Dubey_goi3wa.jpg", linkedin: "#", instagram: "#" },
  { name: "Manoj Kannojiya", role: "Treasurer", image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=200&h=200&fit=crop&crop=face", linkedin: "#", instagram: "#" },
  { name: "Priya Singh", role: "Technical-Head", image: "https://res.cloudinary.com/djg8jw0nt/image/upload/v1769150403/photo_-_Priya_Singh_wzktfy.jpg", linkedin: "#", instagram: "#" },
  { name: "Vaisnavi Singh", role: "Technical-Head", image: "https://res.cloudinary.com/djg8jw0nt/image/upload/v1769152104/WhatsApp_Image_2026-01-23_at_12.37.54_PM_xh3wsb.jpg", linkedin: "#", instagram: "#" },
  { name: "Richa Mishra", role: "Content and Editorial Head", image: "https://images.unsplash.com/photo-1463453091185-61582044d556?w=200&h=200&fit=crop&crop=face", linkedin: "#", instagram: "#" },
  { name: "Fatima Zehra", role: "Content and Editorial Head", image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=200&h=200&fit=crop&crop=face", linkedin: "#", instagram: "#" },
  { name: "Himanshu Tripathi", role: "Sponsors And PR Head", image: "https://res.cloudinary.com/djg8jw0nt/image/upload/v1769152581/581724217_18098761081753442_1317926488398266393_n_y0ii4a.jpg", linkedin: "#", instagram: "#" },
  { name: "Shushant Tiwari", role: "Sponsors and PR Head", image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&h=200&fit=crop&crop=face", linkedin: "#", instagram: "#" },
  { name: "Neha Upadhyay", role: "Management Head", image: "https://res.cloudinary.com/djg8jw0nt/image/upload/v1769152434/591152381_18304099891252364_2389554466688376296_n_rovgbx.jpg", linkedin: "#", instagram: "#" },
  { name: "Aditya Singh", role: "Management Head", image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=200&h=200&fit=crop&crop=face", linkedin: "#", instagram: "#" },
  { name: "Taukin Alam", role: "Media and Alumni Relation", image: "https://images.unsplash.com/photo-1507591064344-4c6ce005b128?w=200&h=200&fit=crop&crop=face", linkedin: "#", instagram: "#" },
  { name: "Abhilasha Mishra", role: "Media and Alumni Relation", image: "https://res.cloudinary.com/djg8jw0nt/image/upload/v1769150380/Abhi_-_Abhilasha_Mishra_xqzqih.png", linkedin: "#", instagram: "#" },
  ] },
};

interface TeamMember {
  name: string;
  role: string;
  image: string;
  linkedin: string;
  instagram: string;
}


const TeamCard = ({ member, index }: { member: TeamMember; index: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay: Math.min(index * 0.05, 0.5) }}
  >
    <Card className="hover-lift group overflow-hidden bg-card/50 backdrop-blur-sm border-primary/10 hover:border-primary/30 transition-all duration-300">
      <CardContent className="p-6 text-center">
        <div className="relative w-28 h-28 mx-auto mb-4 rounded-full overflow-hidden ring-4 ring-primary/20 group-hover:ring-primary/50 transition-all duration-300">
          <img src={member.image} alt={member.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
        </div>
        <h3 className="font-display font-semibold text-foreground text-lg">{member.name}</h3>
        <p className="text-sm text-primary font-medium mb-4">{member.role}</p>
        <div className="flex items-center justify-center gap-3">
          <a
            href={member.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-primary/10 hover:bg-[#0077B5] hover:text-white transition-all duration-300"
            aria-label={`${member.name}'s LinkedIn`}
          >
            <Linkedin className="h-4 w-4" />
          </a>
          <a
            href={member.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-primary/10 hover:bg-gradient-to-br hover:from-[#833AB4] hover:via-[#FD1D1D] hover:to-[#F77737] hover:text-white transition-all duration-300"
            aria-label={`${member.name}'s Instagram`}
          >
            <Instagram className="h-4 w-4" />
          </a>
        </div>
      </CardContent>
    </Card>
  </motion.div>
);

const Team = () => {
  return (
    <Layout>
      <section className="section-padding">
        <div className="container-custom">
          {/* Header */}
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">Our Team</span>
            <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">
              Meet Our <span className="gradient-text">Team</span>
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              The passionate individuals behind The Finance Club across the years.
            </p>
          </motion.div>

          {/* Tabs for all sections */}
          <Tabs defaultValue="position-holders" className="w-full">
            <TabsList className="grid w-full max-w-3xl mx-auto grid-cols-4 mb-12 bg-muted/50">
              <TabsTrigger value="position-holders" className="text-xs md:text-base font-semibold data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                Position Holders
              </TabsTrigger>
              <TabsTrigger value="final-year" className="text-xs md:text-base font-semibold data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                Final Year
              </TabsTrigger>
              <TabsTrigger value="third-year" className="text-xs md:text-base font-semibold data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                Third Year
              </TabsTrigger>
              <TabsTrigger value="sophomore-year" className="text-xs md:text-base font-semibold data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                Sophomore Year
              </TabsTrigger>
            </TabsList>

            {/* Position Holders Tab */}
            <TabsContent value="position-holders">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
              >
                <h2 className="font-display text-3xl font-bold text-center mb-8">
                  <span className="gradient-text">Position Holders</span>
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
                  {positionHolders.map((member, i) => (
                    <TeamCard key={`position-${member.name}`} member={member} index={i} />
                  ))}
                </div>
              </motion.div>
            </TabsContent>

            {/* Year-wise Tabs */}
            {Object.entries(teamData).map(([key, data]) => (
              <TabsContent key={key} value={key}>
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  <h2 className="font-display text-3xl font-bold text-center mb-8">
                    <span className="gradient-text">{data.label}</span> Team
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
                    {data.members.map((member, i) => (
                      <TeamCard key={`${key}-${member.name}`} member={member} index={i} />
                    ))}
                  </div>
                </motion.div>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </section>
    </Layout>
  );
};

export default Team;
