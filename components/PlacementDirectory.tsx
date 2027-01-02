"use client";

import React, { useState } from "react";

export interface PlacedStudentRow {
  name: string;
  packageLpa: string;
  company: string;
  jobProfile: string;
}

const PLACED_STUDENTS: PlacedStudentRow[] = [
  { name: "AJIT MARUTI DESAI", packageLpa: "4 LPA", company: "Europalock, Pune", jobProfile: "Production group leader" },
  { name: "BHANDARI ARATI DINESH", packageLpa: "4 LPA", company: "M Puneithi Software Technology", jobProfile: "Linux Administrator" },
  { name: "DHUMAL MADHURI BAJIRAO", packageLpa: "12 LPA", company: "Selec Controls Pvt Ltd", jobProfile: "Team Lead" },
  { name: "GOLE TEJAL ASHOK", packageLpa: "6 LPA", company: "Vital electronics", jobProfile: "PCB design and development engineer" },
  { name: "GOSAVI NANDINI MAHESH", packageLpa: "3 LPA", company: "Shanti Electricals", jobProfile: "Sales Engineer" },
  { name: "GURAV SHARADA MAHIPAT", packageLpa: "3.5 LPA", company: "Smart Eye Electroniv Systems Pvt. Ltd", jobProfile: "Testing Engineer" },
  { name: "INGOLE PRATIKSHA BABARAO", packageLpa: "3.2 LPA", company: "Frontline Electronics", jobProfile: "QA Engineer" },
  { name: "JADHAVAR MONIKA LAXMAN", packageLpa: "2.5 LPA", company: "Yazaki India Pvt Ltd, Pune", jobProfile: "Production group leader" },
  { name: "KADAM UTTAM VISHVANATH", packageLpa: "3.5 LPA", company: "Smart Eye Electroniv Systems Pvt. Ltd", jobProfile: "Quality Engineer" },
  { name: "KHAN GOUSIYA ANWAR", packageLpa: "2.75 LPA", company: "Surya Logics, Pune", jobProfile: "Operation Maintanace Engineer" },
  { name: "KSHIRSAGAR VAISHNAV SUDHIR", packageLpa: "4.2 LPA", company: "Ajivan Technology, Baner, Qspiders Pune", jobProfile: "Associate Engineer" },
  { name: "LOKHANDE SNEHAL DIPAK", packageLpa: "2 LPA", company: "Mahindra Accelo", jobProfile: "Quality Engineer" },
  { name: "MAYUR SHRIRANG PATIL", packageLpa: "5 LPA", company: "Selec Control Pvt LTD", jobProfile: "PCB Designer" },
  { name: "MEHETRE VEDANT BHAGWAT", packageLpa: "2.5 LPA", company: "Qspiders", jobProfile: "Trainee" },
  { name: "NAIK NIKITA VASANT", packageLpa: "4 LPA", company: "Selec Control Pvt LTD", jobProfile: "R&D engineer" },
  { name: "PADALE AISHWARYA SUDHAKAR", packageLpa: "2.5 LPA", company: "Yazaki India Pvt Ltd, Pune", jobProfile: "Production group leader" },
  { name: "PATIL ANIL SOMSHANKAR", packageLpa: "5 LPA", company: "Selec Control Pvt LTD", jobProfile: "R&D engineer" },
  { name: "RANE DEVEN NANDKISHOR", packageLpa: "5.6 LPA", company: "Selec Control Pvt LTD", jobProfile: "Design Engineer" },
  { name: "RANJEET VILAS CHANDGUDE", packageLpa: "18 LPA", company: "Bgauss Auto Pvt Ltd", jobProfile: "R&D engineer" },
  { name: "RINDHE GAJANAN SAKHARAM", packageLpa: "15 LPA", company: "TATA TECHNOLOGIES", jobProfile: "Technical Lead Engineering" },
  { name: "SAMRUDDHI SURESH PATIL", packageLpa: "5.6 LPA", company: "Selec Control Pvt LTD", jobProfile: "Design Engineer" },
  { name: "SHARMILA GANPAT VEDRE", packageLpa: "5 LPA", company: "Selec Control Pvt LTD", jobProfile: "Design Engineer" },
  { name: "SURVE PRADNYA SANJEEV", packageLpa: "7 LPA", company: "Connectwell Industries Pvt. Ltd.", jobProfile: "Senior Engineer" },
  { name: "SWATI DATTATRAY PHAPALE", packageLpa: "4 LPA", company: "GKN Arospace", jobProfile: "Junior Associate" },
  { name: "WAKCHAURE SAKSHI SOMESHWAR", packageLpa: "2.5 LPA", company: "Surya Logics, Pune", jobProfile: "Operation Maintanace Engineer" },
  { name: "WARANG VISHAL SANTOSH", packageLpa: "4.7 LPA", company: "Tata Capitals, Mumbai", jobProfile: "Data Engineer" },
  { name: "Arote Omkar", packageLpa: "2.5 LPA", company: "Suprime Treon Pvt. Ltd Chakan", jobProfile: "Supervisor" },
  { name: "Bhat Sahil Naresh", packageLpa: "3 LPA", company: "Yazaki India Pvt. Ltd", jobProfile: "Quality Engineer" },
  { name: "Bhor Vaishanavi Ravsaheb", packageLpa: "3 LPA", company: "Yazaki India Pvt. Ltd", jobProfile: "Production Engineer" },
  { name: "Bhujbal Bhumika Bhagwan", packageLpa: "3 LPA", company: "Yazaki India Pvt. Ltd", jobProfile: "Production Engineer" },
  { name: "Dhage Rohit Gajanan", packageLpa: "3 LPA", company: "Yazaki India Pvt. Ltd", jobProfile: "Dispatch Engineer" },
  { name: "Gore Anuja", packageLpa: "2.5 LPA", company: "Jabil Ckt India Pvt Ltd", jobProfile: "IR" },
  { name: "Hande Rohit Bharat", packageLpa: "2.2 LPA", company: "Suprime Treon Pvt. Ltd Chakan", jobProfile: "Dispatch Engineer" },
  { name: "Hawaldar Arbaz Shakil", packageLpa: "2.2 LPA", company: "Swingtel Communication Pvt Ltd Pune", jobProfile: "Field Application Engineer" },
  { name: "Jarahad Sakshi Ramdas", packageLpa: "2.5 LPA", company: "Qspiders, Pune + The Kiran Academy Pune", jobProfile: "Software Testing" },
  { name: "Lahane Vaishanavi Vishvnath", packageLpa: "3 LPA", company: "Yazaki India Pvt. Ltd", jobProfile: "Production Engineer" },
  { name: "Mule Samiksha Sopan", packageLpa: "4.4 LPA", company: "Sakon Technology, Pune", jobProfile: "Team Lead" },
  { name: "Nagare Baleshwari Ashok", packageLpa: "3 LPA", company: "Yazaki India Pvt. Ltd", jobProfile: "Production Engineer" },
  { name: "Nikam Rahul Vasantrao", packageLpa: "21 LPA", company: "KPIT TECHNOLOGIES LTD", jobProfile: "Technical Lead" },
  { name: "Patil Shruti Jayawant", packageLpa: "3 LPA", company: "Yazaki India Pvt. Ltd", jobProfile: "Production Engineer" },
  { name: "Rewale Darshan Anant", packageLpa: "4.5 LPA", company: "Avrora India Marine System Pvt. Ltd, Mumbai", jobProfile: "Service Engineer" },
  { name: "Sarode Amol", packageLpa: "5.5 LPA", company: "Schiendler", jobProfile: "Customer engineer" },
  { name: "Shaikh Summaiya", packageLpa: "3 LPA", company: "Yazaki India Pvt. Ltd + Qspider Pune", jobProfile: "Production Engineer" },
  { name: "Shete Shiwani Ramhari", packageLpa: "3 LPA", company: "Yazaki India Pvt. Ltd", jobProfile: "Production Engineer" },
  { name: "Tamboli Sahil", packageLpa: "3.8 LPA", company: "L&T precision engineering & systems", jobProfile: "Junior engineer" },
];

export default function PlacementDirectory() {
  const [query, setQuery] = useState("");

  const q = query.trim().toLowerCase();
  const filtered = q
    ? PLACED_STUDENTS.filter(
        (s) =>
          s.name.toLowerCase().includes(q) ||
          s.company.toLowerCase().includes(q) ||
          s.jobProfile.toLowerCase().includes(q) ||
          s.packageLpa.toLowerCase().includes(q)
      )
    : PLACED_STUDENTS;

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-extrabold uppercase tracking-wider text-[#178BAA]">
            04 • Student Success Records
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#083D6F] mt-1">
            Student Placement Directory
          </h2>
        </div>

        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search student, company, or role..."
          className="w-full sm:w-80 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#083D6F]"
        />
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#083D6F] text-white text-xs uppercase tracking-wider">
                <th className="py-3.5 px-4 font-bold">#</th>
                <th className="py-3.5 px-4 font-bold">Student Name</th>
                <th className="py-3.5 px-4 font-bold">Package</th>
                <th className="py-3.5 px-4 font-bold">Company</th>
                <th className="py-3.5 px-4 font-bold">Job Profile</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-sm">
              {filtered.map((student, idx) => (
                <tr key={student.name} className="hover:bg-[#f6f7fa]">
                  <td className="py-3 px-4 text-slate-500 font-semibold">
                    {idx + 1}
                  </td>
                  <td className="py-3 px-4 font-bold text-[#083D6F]">
                    {student.name}
                  </td>
                  <td className="py-3 px-4">
                    <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#F7D117]/35 text-[#083D6F] text-xs font-extrabold whitespace-nowrap">
                      {student.packageLpa}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-slate-700 font-medium">
                    {student.company}
                  </td>
                  <td className="py-3 px-4 text-slate-600">
                    {student.jobProfile}
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td
                    colSpan={5}
                    className="py-8 text-center text-sm text-slate-500"
                  >
                    No matching placement records found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
