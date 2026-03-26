import { useState } from "react";
import Layout from "@/components/Layout";
import TaskList, { TaskItem } from "@/components/TaskList";
import PatientCard, { Patient } from "@/components/PatientCard";

const tasks: TaskItem[] = [
  {
    id: "ph-1",
    content: "Perform multidisciplinary preoperative evaluations of vital signs, histories, status, physiological functions, and self-care ability, incorporating risk screening (hypothermia, nausea, vomiting, venous thromboembolism) and frailty assessment via validated tools.",
    category: "Routine Nursing Assessment",
    isCritical: true,
    completed: false
  },
  {
    id: "ph-2",
    content: "Assess urinary system symptoms, sexual function-related symptoms, and erectile function in male patients. Identify risk factors for urosepsis and assist in urological diagnostic examinations like urodynamics and cystoscopy.",
    category: "Urology Specialist Assessment",
    isCritical: true,
    completed: false
  },
  {
    id: "ph-3",
    content: "Provide preoperative education on perioperative care, lifestyle modification, and recovery via face-to-face instruction, written materials, telephone, or smartphone-based methods.",
    category: "Health Education",
    completed: false
  },
  {
    id: "ph-4",
    content: "Implement preoperative prehabilitation to optimize physiological reserve and start pelvic floor muscle training (PFMT) before surgery.",
    category: "Prehabilitation Training",
    completed: false
  },
  {
    id: "ph-5",
    content: "Encourage patients to participate in decision-making to improve patient satisfaction and rehabilitation quality.",
    category: "Patient Participation",
    completed: false
  },
  {
    id: "ph-6",
    content: "Coordinate day-surgery scheduling using information technology, confirm appointment details, and identify conditions that may require postponement.",
    category: "Organization & Coordination",
    isCritical: true,
    completed: false
  }
];

export default function PreHospital() {
  const [currentPatient, setCurrentPatient] = useState<Patient | undefined>(undefined);

  return (
    <Layout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-primary tracking-tight">Pre-hospital Care Management</h1>
          <p className="text-muted-foreground mt-2">
            Preoperative assessment and preparation phase to ensure patients meet day surgery criteria and are physically and mentally prepared.
          </p>
        </div>

        <PatientCard 
          currentPatient={currentPatient}
          onPatientChange={setCurrentPatient}
        />

        <TaskList 
          title="Pre-hospital Assessment & Preparation Tasks" 
          description="Please confirm completion of the following assessments and education items"
          tasks={tasks}
          stage="Pre-hospital Phase"
          patientId={currentPatient?.id || "p1"}
        />
      </div>
    </Layout>
  );
}
