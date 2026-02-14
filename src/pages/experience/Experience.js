import React, { Component } from "react";
import Header from "../../components/header/Header";
import Footer from "../../components/footer/Footer";
import TopButton from "../../components/topButton/TopButton";
import ExperienceAccordion from "../../containers/experienceAccordion/ExperienceAccordion.js";
import "./Experience.css";
import { experience } from "../../portfolio.js";
import { Fade } from "react-reveal";
import ExperienceImg from "./ExperienceImg";

const experience = {
  title: "Experience",
  subtitle: "Work, Internship and Volunteership",
  description:
    "I have worked with many evolving startups as ML and DL Developer, Designer and Software Architect. I have also worked with some well established companies mostly as AI Developer. I love organising events and that is why I am also involved with many opensource communities as a representative.",
  header_image_path: "experience.svg",
  sections: [
    {
      title: "Work",
      experiences: [
        {
          title: "Online igital  Marketing",
          company: "University Of Eastern Africa Baraton",
          company_url: "https://www.vabrisetechnologies.ac.ke",
          logo_path: "legato_logo.png",
          duration: "jan 2022  - Dec 2022",
          location: "Eldoret, Kenya",
          description: "I played a key role in digital marketing of computer products and services for Varbrise Technologies. Through ths job i learned the influence of technology in marketing. This helped sales to sky-rocket by 50% from the orginal value hence shaping the face and marketing strategy of Vabrise Techologies in and outskirts of Eldoret",
          color: "#0879bf"
        },
        {
          title: "Computer maintenance and Clinic",
          company: "University Of Eastern Africa Baraton",
          company_url: "https://www.ueab.ac.ke",
          logo_path: "legato_logo.png",
          duration: "September 2022  - November 2023",
          location: "Eldoret, Kenya",
          description: "The job involved troubleshooting computer software and hardware for both students, faculty and staff i a University setup.",
          color: "#0879bf"
        },
        {
          title: "Android and ML Developer",
          company: "Muffito Incorporation",
          company_url: "https://www.linkedin.com/company/muffito-inc/about/",
          logo_path: "muffito_logo.png",
          duration: "December 2023 - Oct 2024",
          location: "Nairobi, Kenya",
          description:
            "I have created complete Android Application for locating Pub, Bar and beverage shops around you. I have also worked on implementation of algorithms for Face Detection, Text extraction from Image. I was involved in a team for creating complete software architecure of mobile and web application as well as admin panel for company.",
          color: "#9b1578"
        },
      ]
    },
    {
      title: "Internships",
      experiences: [
        {
          title: "Software Developer Intern",
          company: "Globsl Tech Solutions. Ltd.",
          company_url: "https://www.globaltechsolutions.com/",
          logo_path: "delhivery_logo.png",
          duration: "Jan 2024 -  July 2024",
          location: "Gurgaon, Haryana",
          description:
            "I have worked on project of predicting freight rates based on previous data. There were two objectives: (1) To build a forecasting engine to predict daily freight rates. (2) To embed feature in the model which can explain the seasonal major changes in freight rate based on regions and locations. I have closely worked with deep learning models in combination with statistical methods to create solution for this. At the end of internship, I had created model deployed on AWS EC2 with the use of Kafka stream jobs, ElasticSearch and PostgreSQL.",
          color: "#ee3c26"
        },
      ]
    },
    {
      title: "Volunteerships",
      experiences: [

        {
          title: "Developer Program Member",
          company: "Github",
          company_url: "https://github.com/",
          logo_path: "github_logo.png",
          duration: "July 2021 - Dec 2021",
          location: "Work From Home",
          description:
            "I am actively contributing to many opensource projects. I have contributed to projects of organisations like Tensorflow, Uber, Facebook, Google, Scikit-learn, Kiwix, Sympy, Python, NVLabs, Fossasia, Netrack, Keras etc. These contributions include bug fixes, feature requests and formulating peoper documentation for project.",
          color: "#181717"
        },
        {
          title: "Google Explore ML Facilitator",
          company: "Google",
          company_url: "https://about.google/",
          logo_path: "google_logo.png",
          duration: "June 2023 - Oct 2023 ",
          location: "Nairobi, kenya",
          description:
            "Explore Machine Learning (ML) is a Google-sponsored program for university students to get started with Machine Learning. The curriculum offers 3 tracks of ML Content (Beginner, Intermediate, Advanced) and relies on university student facilitators to train other students on campus and to build opensource projects under this program.",
          color: "#4285F4"
        },
        {
          title: "BITSA Web Development Hackathon",
          company: "University Of Eastern Africa Baraton",
          company_url: "https://www.ueab.ac.ke/",
          logo_path: "microsoft_logo.png",
          duration: "Sep 2025 -   October 2025",
          location: "Eldoret, Kenya",
          description:
            "I engaged in a colaborative student group hackathon to design and develop a modern website for BITSA. BITSA is a student union meant for students pursuing courses in the department of Information Systems ad Computing.",
          color: "#D83B01"
        },

        {
          title: "Innovation Week",
          company: "University Of Eastern Africa Baraton",
          company_url:
            "https://www.ueab.ac.ke",
          logo_path: "dsc_logo.png",
          duration: "Oct 2025 - Nov 2025",
          location: "Eldoret, Kenya",
          description:
            "I engaged with a group of students in formulation and innovation of idealogies and innovation of projects using new edge cutting technologies. Personally i designed an ONLINE  MULTI-VENDOR GAS ORDER AND  DELIVERY MOBILE APPLICATION concerned with modern purchase and delivery of Gas products with third party payments gateways like M-Pesa and Stripe ",
          color: "#0C9D58"
        },
        {
          title: "BITSA Logo Design Hackathon",
          company: "University Of Eastern Africa Baraton",
          company_url:
            "https://www.ueab.ac.ke",
          logo_path: "dsc_logo.png",
          duration: "  Nov 2025",
          location: "Eldoret, Kenya",
          description:
            "Through knowledge and creativity in graphics design i participated in BITSA Logo Design Hckathon with a group of students which ended up very successful  ",
          color: "#0C9D58"
        },

      ]
    }
  ]
};

class Experience extends Component {
  render() {
    const theme = this.props.theme;
    return (
      <div className="experience-main">
        <Header theme={theme} />
        <div className="basic-experience">
          <Fade bottom duration={2000} distance="40px">
            <div className="experience-heading-div">
              <div className="experience-heading-img-div">
                {/* <img
									src={require(`../../assets/images/${experience["header_image_path"]}`)}
									alt=""
								/> */}
                <ExperienceImg theme={theme} />
              </div>
              <div className="experience-heading-text-div">
                <h1
                  className="experience-heading-text"
                  style={{ color: theme.text }}
                >
                  {experience.title}
                </h1>
                <h3
                  className="experience-heading-sub-text"
                  style={{ color: theme.text }}
                >
                  {experience["subtitle"]}
                </h3>
                <p
                  className="experience-header-detail-text subTitle"
                  style={{ color: theme.secondaryText }}
                >
                  {experience["description"]}
                </p>
              </div>
            </div>
          </Fade>
        </div>
        <ExperienceAccordion sections={experience["sections"]} theme={theme} />
        <Footer theme={this.props.theme} onToggle={this.props.onToggle} />
        <TopButton theme={this.props.theme} />
      </div>
    );
  }
}

export default Experience;
