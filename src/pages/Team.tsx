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
  { name: "Manish Kumar", role: "Chairperson", image: "https://res.cloudinary.com/djg8jw0nt/image/upload/v1769103877/IMG-20260121-WA0019_-_Prashant_Sharma_vsbrmx.jpg", linkedin: "https://www.linkedin.com/in/manishkr1784?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app", instagram: "#" },
  { name: "Himanshu Yadav", role: "Vice-Chairperson", image: "https://res.cloudinary.com/djg8jw0nt/image/upload/v1769150407/Picsart_26-01-19_22-10-04-887_-_Himanshu_Yadav_rhtb8f.jpg", linkedin: " https://linkedin.com/in/ himanshu-yadav", instagram: "#" },
  { name: "Chaitanya Raj", role: "Vice-Chairperson", image: "https://res.cloudinary.com/djg8jw0nt/image/upload/v1768938420/IMG_20251223_153811_-_Chaitanya_Raj_1_wbfuyv.jpg", linkedin: "https://www.linkedin.com/in/rajchaitanya", instagram: "#" },
  { name: "Rojita Gurung", role: "Vice-Chairperosn", image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop&crop=face", linkedin: "#", instagram: "#" },
  { name: "Akarsh Singh", role: "Secretary", image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face", linkedin: "#", instagram: "#" },
  { name: "Mansi Upadhyay", role: "Secretary", image: "https://res.cloudinary.com/djg8jw0nt/image/upload/v1769150397/IMG_20260115_195320_-_MANSI_UPADHYAY_oxfeer.jpg", linkedin: "https://www.linkedin.com/in/mansi-upadhyay27?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app", instagram: "#" },
  { name: "Aman Patel", role: "Secretary", image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200&h=200&fit=crop&crop=face", linkedin: "#", instagram: "#" },
  { name: "Harsh Bansal", role: "Secretary", image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&h=200&fit=crop&crop=face", linkedin: "#", instagram: "#" },
  { name: "Arav Prajapati", role: "Vice-Secretary", image: "https://res.cloudinary.com/djg8jw0nt/image/upload/v1769165586/1740138088503_-_Arav_Prajapati_dy1j0g.jpg", linkedin: "https://www.linkedin.com/in/arav-prajapati-917061250/", instagram: "#" },
  { name: "Tanush Hirwani", role: "Vice-Secretary", image: "https://res.cloudinary.com/djg8jw0nt/image/upload/v1768938788/8100ec9c-8d3a-4fc7-9fa8-01031a543851_1_-_Tanush_Hirwani_qaouji.jpg", linkedin: "https://www.linkedin.com/in/tanush-hirwani-277631294?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app", instagram: "#" },
  { name: "Maheek Nand Rai", role: "Vice-Secretary", image: "https://res.cloudinary.com/djg8jw0nt/image/upload/v1769150378/1000016941_-_Maaheek_Nand_Rai_xv885u.jpg", linkedin: "https://www.linkedin.com/in/maaheek-nand-rai-8856382b3?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app", instagram: "#" },
  { name: "Prashant Sharma", role: "Treasurer", image: "https://res.cloudinary.com/djg8jw0nt/image/upload/v1768937201/IMG-20250822-WA0001_-_Prashant_Sharma_lvxkdk.jpg", linkedin: "https://www.linkedin.com/in/prashant-sharma-311461256?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app", instagram: "#" },
  { name: "Akanksha Dubey", role: "Treasurer", image: "https://res.cloudinary.com/djg8jw0nt/image/upload/v1769150386/IMG-20250730-WA0041_-_Akanksha_Dubey_goi3wa.jpg", linkedin: "#", instagram: "#" },
  { name: "Manoj Kannojiya", role: "Treasurer", image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=200&h=200&fit=crop&crop=face", linkedin: "#", instagram: "#" },
  { name: "Priya Singh", role: "Technical-Head", image: "https://res.cloudinary.com/djg8jw0nt/image/upload/v1769150403/photo_-_Priya_Singh_wzktfy.jpg", linkedin: "https://www.linkedin.com/in/priya-s-1b2329259", instagram: "#" },
  { name: "Vaisnavi Singh", role: "Technical-Head", image: "https://res.cloudinary.com/djg8jw0nt/image/upload/v1769152104/WhatsApp_Image_2026-01-23_at_12.37.54_PM_xh3wsb.jpg", linkedin: "#", instagram: "#" },
  { name: "Richa Mishra", role: "Content and Editorial Head", image: "https://images.unsplash.com/photo-1463453091185-61582044d556?w=200&h=200&fit=crop&crop=face", linkedin: "#", instagram: "#" },
  { name: "Fatima Zehra", role: "Content and Editorial Head", image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=200&h=200&fit=crop&crop=face", linkedin: "#", instagram: "#" },
  { name: "Himanshu Tripathi", role: "Sponsors And PR Head", image: "https://res.cloudinary.com/djg8jw0nt/image/upload/v1769152581/581724217_18098761081753442_1317926488398266393_n_y0ii4a.jpg", linkedin: "#", instagram: "#" },
  { name: "Shushant Tiwari", role: "Sponsors and PR Head", image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&h=200&fit=crop&crop=face", linkedin: "#", instagram: "#" },
  { name: "Neha Upadhyay", role: "Management Head", image: "https://res.cloudinary.com/djg8jw0nt/image/upload/v1769152434/591152381_18304099891252364_2389554466688376296_n_rovgbx.jpg", linkedin: "#", instagram: "#" },
  { name: "Aditya Singh", role: "Management Head", image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=200&h=200&fit=crop&crop=face", linkedin: "#", instagram: "#" },
  { name: "Taukin Alam", role: "Media and Alumni Relation", image: "https://images.unsplash.com/photo-1507591064344-4c6ce005b128?w=200&h=200&fit=crop&crop=face", linkedin: "#", instagram: "#" },
  { name: "Abhilasha Mishra", role: "Media and Alumni Relation", image: "https://res.cloudinary.com/djg8jw0nt/image/upload/v1769150380/Abhi_-_Abhilasha_Mishra_xqzqih.png", linkedin: "https://www.linkedin.com/in/abhilasha-mishra-1a033a348", instagram: "#" },
];



const teamData = {
  "final-year": {
    label: "Final Year", members: [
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
      { name: "Neha Upadhyay", role: "Management Head", image: "https://res.cloudinary.com/djg8jw0nt/image/upload/v1769152434/591152381_18304099891252364_2389554466688376296_n_rovgbx.jpga", linkedin: "#", instagram: "#" },
      { name: "Aditya Singh", role: "Management Head", image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=200&h=200&fit=crop&crop=face", linkedin: "#", instagram: "#" },
      { name: "Taukin Alam", role: "Media and Alumni Relation", image: "https://images.unsplash.com/photo-1507591064344-4c6ce005b128?w=200&h=200&fit=crop&crop=face", linkedin: "#", instagram: "#" },
      { name: "Abhilasha Mishra", role: "Media and Alumni Relation", image: "https://res.cloudinary.com/djg8jw0nt/image/upload/v1769150380/Abhi_-_Abhilasha_Mishra_xqzqih.png", linkedin: "#", instagram: "#" },

    ]
  },
  "third-year": {
    label: "Third Year", members: [
      { name: "Garima Yadav ", role: "Senior Executive Member", image: "https://res.cloudinary.com/djg8jw0nt/image/upload/v1769201927/IMG_0660_-_Garima_Yadav_c17aaf.jpg", linkedin: "https://www.linkedin.com/in/garima-yadav-52117a24b?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" },
      { name: "Sachin Kumar", role: "Senior Executive Member", image: "https://res.cloudinary.com/djg8jw0nt/image/upload/v1769150388/IMG-20260120-WA0000_-_Sachin_Kumar_sv5nac.jpg", linkedin: "https://www.linkedin.com/in/sachin-kumar-a704643a7?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" },
      { name: "Goldi singh ", role: "Senior Executive Member", image: "https://res.cloudinary.com/djg8jw0nt/image/upload/v1769150381/file_0000000010d871fa92faffb1dce2ca63_-_Goldi_Singh_k28haf.png", linkedin: "https://www.linkedin.com/in/goldi-singh-7b29643a5/" },
      { name: "Garima Raj", role: "Senior Executive Member", image: "https://res.cloudinary.com/djg8jw0nt/image/upload/v1769150381/IMG-20250218-WA0056_-_Garima_Raj_utxvbf.jpg", linkedin: "https://www.linkedin.com/in/garima-raj-966226302" },
      { name: "Praveen Yadav", role: "Senior Executive Member", image: "https://res.cloudinary.com/djg8jw0nt/image/upload/v1769150380/1750796549527_-_PRAVEEN_YADAV_owcmvp.jpg", linkedin: "https://www.linkedin.com/in/weka-praveen -931a1925a" },
      { name: "Amit Singh", role: "Senior Executive Member", image: "https://res.cloudinary.com/djg8jw0nt/image/upload/v1769103877/IMG-20260121-WA0019_-_Prashant_Sharma_vsbrmx.jpg", linkedin: "#" },
      { name: "Ashutosh Kumar", role: "Senior Executive Member", image: "https://res.cloudinary.com/djg8jw0nt/image/upload/v1769103877/IMG-20260121-WA0019_-_Prashant_Sharma_vsbrmx.jpg", linkedin: "#" },
      { name: "Prince Prasad", role: "Senior Executive Member", image: "https://res.cloudinary.com/djg8jw0nt/image/upload/v1769103877/IMG-20260121-WA0019_-_Prashant_Sharma_vsbrmx.jpg", linkedin: "#" },


    ]
  },
  "sophomore-year": {
    label: "Sophomore Year", members: [
      { name: "Abhi Aryan", role: "Executive Mmber", image: "htmtps://res.cloudinary.com/djg8jw0nt/image/upload/v1769103877/IMG-20260121-WA0019_-_Prashant_Sharma_vsbrmx.jpg", linkedin: "https://www.linkedin.com/in/abhi-aryan-7176b3327/" },
      { name: "Abhishek Gautam", role: "Executive Mmber", image: "htmtps://res.cloudinary.com/djg8jw0nt/image/upload/v1769103877/IMG-20260121-WA0019_-_Prashant_Sharma_vsbrmx.jpg", linkedin: "https://www.linkedin.com/in/abhishek-gautam-68149a256/" },
      { name: "Aashi Srivastav", role: "Executive Mmber", image: "https://res.cloudinary.com/djg8jw0nt/image/upload/v1769150387/IMG-20251016-WA0022_-_Aashi_Srivastava_zjtibp.jpg", linkedin: "https://www.linkedin.com/in/aashi-srivastava-8390b8345?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" },
      { name: "Aayush Gautam", role: "Executive Mmber", image: "https://res.cloudinary.com/djg8jw0nt/image/upload/v1769199027/WhatsApp_Image_2026-01-24_at_1.22.15_AM_vd9lcg.jpg", linkedin: "https://www.linkedin.com/in/aayush-gautam-3986a2306" },
      { name: "Aditya Raj Dubey", role: "Executive Mmber", image: "https://res.cloudinary.com/djg8jw0nt/image/upload/v1769150382/IMG-20250501-WA0015_-_Aditya_Raj_Dubey_htccho.jpg", linkedin: "https://www.linkedin.com/in/aditya-raj-dubey-9478023a7" },
      { name: "Amun Kanojia", role: "Executive Mmber", image: "https://res.cloudinary.com/djg8jw0nt/image/upload/v1769150395/IMG_20260114_214850_495_-_Amun_Kannojiya_athcta.jpg", linkedin: "https://www.linkedin.com/in/amun-kanojaya-b8a4b3393?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app", },
      { name: "Ashish Kushwaha", role: "Executive Mmber", image: "https://res.cloudinary.com/djg8jw0nt/image/upload/v1769150395/IMG_20260110_100953370_HDR_4_-_Ashish_Kushwaha_v2wpil.jpg", linkedin: "https://www.linkedin.com/in/ashish-kushwaha-b8a209342?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app", instagram: "#" },
      { name: "Atul Dubey", role: "Executive Mmber", image: "https://res.cloudinary.com/djg8jw0nt/image/upload/v1769150395/IMG_20250831_150303_-_Atul_Dubey_At_eclh2d.jpg", linkedin: "https://www.linkedin.com/in/atul-dubey-912bba310", instagram: "#" },
      { name: "Anshika Tripathi", role: "Executive Mmber", image: "https://res.cloudinary.com/djg8jw0nt/image/upload/v1769197329/WhatsApp_Image_2026-01-24_at_1.11.38_AM_oujujf.jpg", linkedin: "#", instagram: "#" },
      { name: "Divyansh Tiwari", role: "Executive Mmber", image: "https://res.cloudinary.com/djg8jw0nt/image/upload/v1769150389/IMG_0558_-_Divyansh_Shekhar_Tiwari_qul4rc.jpg", linkedin: "https://www.linkedin.com/in/divyansh-shekhar-tiwari-140125326?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app", instagram: "#" },
      { name: "Indresh Yadav", role: "Executive Mmber", image: "https://res.cloudinary.com/djg8jw0nt/image/upload/v1769150408/WhatsApp_Image_2026-01-08_at_11.19.01_PM_-_Indresh_Yadav_lglkro.jpg", linkedin: "https://www.linkedin.com/in/indresh-yadav-68029632a/", instagram: "#" },
      { name: "Manas Pandey", role: "Executive Mmber", image: "https://res.cloudinary.com/djg8jw0nt/image/upload/v1769150390/IMG_20241201_105145_498_-_Manas_Pandey_ysptqp.webp", linkedin: "https://www.linkedin.com/in/manshi-gupta-23277533a?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app", instagram: "#" },
      { name: "Manshi Gupta", role: "Executive Mmber", image: "https://res.cloudinary.com/djg8jw0nt/image/upload/v1769150397/IMG_20260120_230953_1_1_-_Manshi_Gupta_wcawzn.png", linkedin: "https://www.linkedin.com/in/manshi-gupta-23277533a?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app", instagram: "#" },
      { name: "Meenal Khattar", role: "Executive Mmber", image: "https://res.cloudinary.com/djg8jw0nt/image/upload/v1769199367/549163276_18066646592190134_5945563742272975215_n_m2koz0.jpga", linkedin: "#", instagram: "#" },
      { name: "Nidhi Singh", role: "Executive Mmber", image: "https://res.cloudinary.com/djg8jw0nt/image/upload/v1769150379/20251208172620282_-_Nidhi_Singh_pesgwz.jpg", linkedin: "https://www.linkedin.com/in/nidhi-singh-0b40b0309?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app", instagram: "#" },
      { name: "Payal Tripathi", role: "Executive Mmber", image: "https://res.cloudinary.com/djg8jw0nt/image/upload/v1769150381/f597b5d2-3649-4b13-936a-21e04511bed2_-_Payal_Tripathi_u5cqcl.jpg", linkedin: "http://linkedin.com/in/payal-tripathi-398743355", instagram: "#" },
      { name: "Puspendra Singh", role: "Executive Mmber", image: "https://res.cloudinary.com/djg8jw0nt/image/upload/v1769150379/20251027_154447_-_Pushpendra_Singh_dkzono.jpg", linkedin: "https://www.linkedin.com/in/pushpendra-singh-2005oct?utm_source=share_via&utm_content=profile&utm_medium=member_android", instagram: "#" },
      { name: "Rahul Mudgal", role: "Executive Mmber", image: "https://res.cloudinary.com/djg8jw0nt/image/upload/v1769150409/Screenshot_2025_1216_131104_-_Rahul_Mudgal_i8srmw.png", linkedin: "https://www.linkedin.com/in/rahul-mudgal-41357423b?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app", instagram: "#" },
      { name: "Sakshi Tiwari", role: "Executive Mmber", image: "https://res.cloudinary.com/djg8jw0nt/image/upload/v1769150404/Pi7_Passport_Photo_-_Sakshi_Tiwari_ldrfpe.jpg", linkedin: "https://www.linkedin.com/in/sakshi-tiwari-29755b327?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app", instagram: "#" },
      { name: "Saurabh Gupta", role: "Executive Mmber", image: "https://res.cloudinary.com/djg8jw0nt/image/upload/v1769103877/IMG-20260121-WA0019_-_Prashant_Sharma_vsbrmx.jpg", linkedin: "#", instagram: "#" },
      { name: "Saurabh Kumar", role: "Executive Mmber", image: "https://res.cloudinary.com/djg8jw0nt/image/upload/v1769150399/IMG_20260121_011159_347_1_1_1_-_Saurabh_Pandey_jhwyol.jpg", linkedin: "#", instagram: "#" },
      { name: "Shalini Yadav", role: "Executive Mmber", image: "https://res.cloudinary.com/djg8jw0nt/image/upload/v1769150397/IMG_20260115_172109770_HDR_-_SHALINI_YADAV_gjjvhe.jpg", linkedin: "https://www.linkedin.com/in/shalini-yadav-b0a537331?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app", },
      { name: "Shweta Singh", role: "Executive Mmber", image: "https://res.cloudinary.com/djg8jw0nt/image/upload/v1769150387/IMG-20250920-WA0222_-_Shweta_Singh_vncfk8.jpg", linkedin: "https://www.linkedin.com/in/shweta-singh-ab00b7354?utm_source=share_via&utm_content=profile&utm_medium=member_android", },
      { name: "Siddharth Singh", role: "Executive Mmber", image: "https://res.cloudinarfy.com/djg8jw0nt/image/upload/v1769103877/IMG-20260121-WA0019_-_Prashant_Sharma_vsbrmx.jpg", linkedin: "#" },
      { name: "Siddhi Srivastava", role: "Executive Mmber", image: "https://res.cloudinary.com/djg8jw0nt/image/upload/v1769150388/IMG-20251107-WA0214_-_Siddhi_Srivastava_nscls4.jpg", linkedin: "https://www.linkedin.com/in/siddhi-srivastava-19a511370?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app", instagram: "#" },
      { name: "Sumit Kumar", role: "Executive Mmber", image: "https://res.cloudinary.com/djg8jw0nt/image/upload/v1769150409/WhatsApp_Image_2026-01-21_at_00.42.27_-_Sumit_Kumar_ah8bgi.jpg", linkedin: "#" },
      { name: "Tarun Gupta", role: "Executive Mmber", image: "https://res.cloudinary.com/djg8jw0nt/image/upload/v1769150407/Screenshot_2025-03-20-22-37-43-19_40deb401b9ffe8e1df2f1cc5ba480b12_-_TARUN_GUPTA_y3hhef.jpg", linkedin: "#" },
      { name: "Trayambak Tiwari", role: "Executive Mmber", image: "https://res.cloudinary.com/djg8jw0nt/image/upload/v1769150401/IMG_2735_-_Trayambak_rjggyu.jpg", linkedin: "#", instagram: "#" },
      { name: "Utkarsh Sahu", role: "Executive Mmber", image: "https://res.cloudinary.com/djg8jw0nt/image/upload/v1769150397/IMG_20260121_000157_-_Utkarsh_Sahu_huldp6.jpg", linkedin: "www.linkedin.com/in/ utkarsh-sahu-46b593273" },
      { name: "Utkarsh Tiwari", role: "Executive Mmber", image: "htmtps://res.cloudinary.com/djg8jw0nt/image/upload/v1769103877/IMG-20260121-WA0019_-_Prashant_Sharma_vsbrmx.jpg", linkedin: "#" },
      { name: "Vivan Sachan", role: "Executive Mmber", image: "https://res.cloudinary.com/djg8jw0nt/image/upload/v1769150408/Snapchat-168442617_-_Vivan_Sachan_hjbgoy.jpg", linkedin: "https://www.linkedin.com/in/vivan-sachan-aaaa11372" },
    ]
  },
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
