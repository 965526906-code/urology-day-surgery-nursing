import { useState } from "react";
import Layout from "@/components/Layout";
import TaskList, { TaskItem } from "@/components/TaskList";
import PatientCard, { Patient } from "@/components/PatientCard";

const tasks: TaskItem[] = [
  {
    id: "io-1",
    content: "Implement standardized handover, identity verification, surgical safety checks, and clarify discharge criteria in the anesthesia recovery room.",
    category: "Safety Management",
    isCritical: true,
    completed: false
  },
  {
    id: "io-2",
    content: "Monitor vital signs during surgery and assess drainage and bleeding volume.",
    category: "Condition Monitoring",
    isCritical: true,
    completed: false
  },
  {
    id: "io-3",
    content: "Safely position the patient to ensure proper alignment and facilitate surgical exposure.",
    category: "Positioning Management",
    completed: false
  },
  {
    id: "io-4",
    content: "Prepare and assist with appropriate surgical instruments or equipment to optimize visualization.",
    category: "Equipment Preparation",
    completed: false
  },
  {
    id: "io-5",
    content: "Prevent hypothermia by preheating the OR (30 min pre-surgery), using warming adjuncts, and maintaining irrigation fluids at 37\u00B0C.",
    category: "Temperature Management",
    isCritical: true,
    completed: false
  },
  {
    id: "io-6",
    content: "Assist in intraoperative fluid therapy, including control of infusion pump flow rate and pressure.",
    category: "Fluid Management",
    completed: false
  },
  {
    id: "io-7",
    content: "Assist in collecting intraoperative specimens (e.g., renal pelvic urine or stone cultures) and use Internet-based technologies for efficient transfer.",
    category: "Specimen Management",
    completed: false
  }
];

export default function IntraOperative() {
  const [currentPatient, setCurrentPatient] = useState<Patient | undefined>(undefined);

  return (
    <Layout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-primary tracking-tight">Intra-operative Care Management</h1>
          <p className="text-muted-foreground mt-2">
            Safety checks and coordination during surgery, focusing on temperature protection and fluid management.
          </p>
        </div>

        <PatientCard 
          currentPatient={currentPatient}
          onPatientChange={setCurrentPatient}
        />

        <TaskList 
          title="Intra-operative Coordination Tasks" 
          description="Key points for nursing coordination and safety management during surgery"
          tasks={tasks}
          stage="Intra-operative Phase"
          patientId={currentPatient?.id || "p1"}
        />
      </div>
    </Layout>
  );
}
