import { useState } from "react";
import Layout from "@/components/Layout";
import TaskList, { TaskItem } from "@/components/TaskList";
import PatientCard, { Patient } from "@/components/PatientCard";

const tasks: TaskItem[] = [
  {
    id: "po-1",
    content: "Reassess patients on the day of surgery for eligibility and complete preoperative preparation according to ERAS principles to reduce waiting time.",
    category: "Standardized Process",
    isCritical: true,
    completed: false
  },
  {
    id: "po-2",
    content: "Manage urinary tract infection (UTI) symptoms; administer antimicrobial therapy based on microbial sensitivity or prophylactic antibiotics as prescribed.",
    category: "Specialist Nursing",
    isCritical: true,
    completed: false
  },
  {
    id: "po-3",
    content: "Implement preoperative fasting: avoid fried/fatty foods for 8 hours, starchy solids for 6 hours, and clear fluids for 2 hours before surgery.",
    category: "Dietary Nursing",
    isCritical: true,
    completed: false
  },
  {
    id: "po-4",
    content: "Correct perioperative infection risk factors and avoid strict blood sugar control with hypoglycemic drugs in type 2 diabetes or non-diabetic patients.",
    category: "Medication Care",
    completed: false
  },
  {
    id: "po-5",
    content: "Use elastic stockings and administer low-molecular-weight heparin as prescribed for patients at risk of thrombosis.",
    category: "Safety Protection",
    completed: false
  },
  {
    id: "po-6",
    content: "Maintain water and electrolyte balance using balanced electrolyte solutions for fluid management.",
    category: "Fluid Management",
    completed: false
  },
  {
    id: "po-7",
    content: "Use distraction methods such as music, television, or magazines to relieve preoperative anxiety.",
    category: "Psychological Support",
    completed: false
  }
];

export default function PreOperative() {
  const [currentPatient, setCurrentPatient] = useState<Patient | undefined>(undefined);

  return (
    <Layout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-primary tracking-tight">Pre-operative Care Management</h1>
          <p className="text-muted-foreground mt-2">
            Preoperative preparation and re-assessment on the day of surgery to ensure safety and timeliness.
          </p>
        </div>

        <PatientCard 
          currentPatient={currentPatient}
          onPatientChange={setCurrentPatient}
        />

        <TaskList 
          title="Pre-operative Preparation Tasks" 
          description="Please complete the following checks before transfer to OR"
          tasks={tasks}
          stage="Pre-operative Phase"
          patientId={currentPatient?.id || "p1"}
        />
      </div>
    </Layout>
  );
}
