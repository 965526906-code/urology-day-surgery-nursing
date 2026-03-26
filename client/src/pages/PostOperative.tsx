import { useState } from "react";
import Layout from "@/components/Layout";
import TaskList, { TaskItem } from "@/components/TaskList";
import PatientCard, { Patient } from "@/components/PatientCard";

const tasks: TaskItem[] = [
  {
    id: "post-1",
    content: "Monitor respiratory, cardiovascular, and neuromuscular function, mental state, pain, nausea, and urination; use ECG monitoring when indicated.",
    category: "Condition Monitoring",
    isCritical: true,
    completed: false
  },
  {
    id: "post-2",
    content: "Encourage a semi-recumbent position or appropriate in-bed movement; avoid routine flat positioning without a pillow.",
    category: "Posture Care",
    completed: false
  },
  {
    id: "post-3",
    content: "Manage early post-catheterization incontinence through voiding diaries and pad tests; guide PFMT and early erectile function screening.",
    category: "Specialist Nursing",
    isCritical: true,
    completed: false
  },
  {
    id: "post-4",
    content: "Assess pain using validated scales and implement standardized multimodal analgesia.",
    category: "Comfort Care",
    completed: false
  },
  {
    id: "post-5",
    content: "Ensure proper fixation of catheters and tubes, maintain dressing hygiene, and remove tubes as early as appropriate.",
    category: "Catheter Care",
    isCritical: true,
    completed: false
  },
  {
    id: "post-6",
    content: "Resume oral intake early, encourage mobilization, and provide discharge education on warning signs like intestinal obstruction.",
    category: "Rehabilitation Promotion",
    completed: false
  },
  {
    id: "post-7",
    content: "Use antiemetics as directed to prevent and treat nausea and vomiting.",
    category: "Comfort Care",
    completed: false
  },
  {
    id: "post-8",
    content: "Ensure emergency personnel are available for complications and implement mechanical prophylaxis (stockings/IPC) for venous thromboembolism.",
    category: "Safety Management",
    isCritical: true,
    completed: false
  },
  {
    id: "post-9",
    content: "Provide psychological support and encourage involvement of relatives and friends.",
    category: "Psychological Support",
    completed: false
  }
];

export default function PostOperative() {
  const [currentPatient, setCurrentPatient] = useState<Patient | undefined>(undefined);

  return (
    <Layout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-primary tracking-tight">Post-operative Care Management</h1>
          <p className="text-muted-foreground mt-2">
            Post-operative recovery and observation, promoting rapid recovery and preventing complications.
          </p>
        </div>

        <PatientCard 
          currentPatient={currentPatient}
          onPatientChange={setCurrentPatient}
        />

        <TaskList 
          title="Post-operative Observation & Care Tasks" 
          description="Key observation points for PACU and ward post-operative care"
          tasks={tasks}
          stage="Post-operative Phase"
          patientId={currentPatient?.id || "p1"}
        />
      </div>
    </Layout>
  );
}
