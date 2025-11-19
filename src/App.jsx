import React from "react";
import { Bookmark, User } from "lucide-react";
import Cards from "./Components/Cards";
import Users from "./Components/Users";
function App() {
  const jobOpenings = [
    {
      brandLogo: "https://logo.clearbit.com/google.com",
      companyName: "Google",
      date: "2025-01-10",
      posted: "5 days ago",
      post: "Frontend Engineer",
      tag1: "Full-time",
      tag2: "Senior Level",
      pay: "$85/hr",
      location: "Mountain View, USA",
    },
    {
      brandLogo: "https://logo.clearbit.com/meta.com",
      companyName: "Meta",
      date: "2025-01-02",
      posted: "2 weeks ago",
      post: "Backend Developer",
      tag1: "Full-time",
      tag2: "Mid Level",
      pay: "$78/hr",
      location: "Menlo Park, USA",
    },
    {
      brandLogo: "https://logo.clearbit.com/amazon.com",
      companyName: "Amazon",
      date: "2024-12-22",
      posted: "3 weeks ago",
      post: "Cloud Support Engineer",
      tag1: "Full-time",
      tag2: "Junior Level",
      pay: "$62/hr",
      location: "Seattle, USA",
    },
    {
      brandLogo: "https://logo.clearbit.com/apple.com",
      companyName: "Apple",
      date: "2024-12-29",
      posted: "10 days ago",
      post: "UI/UX Designer",
      tag1: "Part-time",
      tag2: "Senior Level",
      pay: "$70/hr",
      location: "Cupertino, USA",
    },
    {
      brandLogo: "https://logo.clearbit.com/netflix.com",
      companyName: "Netflix",
      date: "2025-01-12",
      posted: "3 days ago",
      post: "Full-Stack Developer",
      tag1: "Full-time",
      tag2: "Mid Level",
      pay: "$90/hr",
      location: "Los Gatos, USA",
    },
    {
      brandLogo: "https://logo.clearbit.com/microsoft.com",
      companyName: "Microsoft",
      date: "2024-12-18",
      posted: "4 weeks ago",
      post: "DevOps Engineer",
      tag1: "Full-time",
      tag2: "Senior Level",
      pay: "$88/hr",
      location: "Redmond, USA",
    },
    {
      brandLogo: "https://logo.clearbit.com/tesla.com",
      companyName: "Tesla",
      date: "2025-01-14",
      posted: "2 days ago",
      post: "AI Engineer",
      tag1: "Full-time",
      tag2: "Senior Level",
      pay: "$120/hr",
      location: "Austin, USA",
    },
    {
      brandLogo: "https://logo.clearbit.com/openai.com",
      companyName: "OpenAI",
      date: "2025-01-08",
      posted: "1 week ago",
      post: "Machine Learning Engineer",
      tag1: "Full-time",
      tag2: "Mid Level",
      pay: "$110/hr",
      location: "San Francisco, USA",
    },
    {
      brandLogo: "https://logo.clearbit.com/nvidia.com",
      companyName: "NVIDIA",
      date: "2024-12-30",
      posted: "12 days ago",
      post: "GPU Software Engineer",
      tag1: "Full-time",
      tag2: "Senior Level",
      pay: "$95/hr",
      location: "Santa Clara, USA",
    },
    {
      brandLogo: "https://blog.adobe.com/en/publish/2020/05/28/media_1d87bf78b1ce19defbef0c7858b4df696215a4048.png?width=750&format=png&optimize=medium",
      companyName: "Adobe",
      date: "2025-01-05",
      posted: "9 days ago",
      post: "Product Designer",
      tag1: "Part-time",
      tag2: "Mid Level",
      pay: "$67/hr",
      location: "San Jose, USA",
    },
  ];

  return (
    <div className="parent">
      {jobOpenings.map(function (e,index) {
    
        
        return (
        <div key={index}>
          <Cards
          key = {index}
            company={e.companyName}
            post={e.post}
            tag1={e.tag1}
            tag2={e.tag2}
            logo ={e.brandLogo}
            pay = {e.pay}
            loco = {e.location}
            posted = {e.posted}
          />
        </div>
        );
      })}
    </div>
  );
}

export default App;
