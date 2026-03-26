import { useState } from "react";
import Layout from "@/components/Layout";
import TaskList, { TaskItem } from "@/components/TaskList";
import PatientCard, { Patient } from "@/components/PatientCard";

const tasks: TaskItem[] = [
  {
    id: "dc-1",
    content: "Mandate caregiver accompaniment and utilize validated scoring criteria to ensure discharge readiness and patient safety.",
    category: "Discharge Assessment",
    isCritical: true,
    completed: false
  },
  {
    id: "dc-2",
    content: "Conduct voiding tests; manage bladder capacity >500 ml with indwelling catheterization for 24-48 hours. Patients with bladder surgery/injury require 7-14 days of catheterization.",
    category: "Specialist Assessment",
    isCritical: true,
    completed: false
  },
  {
    id: "dc-3",
    content: "Provide path-based discharge guidance: restrict sexual intercourse and strenuous activity for 6 weeks; manage incontinence via lifestyle adjustments and tailored exercise.",
    category: "Health Education",
    completed: false
  }
];

export default function Discharge() {
  const [currentPatient, setCurrentPatient] = useState<Patient | undefined>(undefined);

  return (
    <Layout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-primary tracking-tight">Discharge Management</h1>
          <p className="text-muted-foreground mt-2">
            Discharge assessment and guidance to ensure safe departure and mastery of home care knowledge.
          </p>
        </div>

        <PatientCard 
          currentPatient={currentPatient}
          onPatientChange={setCurrentPatient}
        />

        <TaskList 
          title="Discharge Preparation Tasks" 
          description="Assessments and guidance that must be completed before patient discharge"
          tasks={tasks}
          stage="Discharge Phase"
          patientId={currentPatient?.id || "p1"}
        />
      </div>
    </Layout>
  );
}
