import { useState } from "react";
import Layout from "@/components/Layout";
import TaskList, { TaskItem } from "@/components/TaskList";
import PatientCard, { Patient } from "@/components/PatientCard";

const tasks: TaskItem[] = [
  {
    id: "fu-1",
    content: "Establish a professional nursing follow-up team for standardized and targeted services.",
    category: "Follow-up Team",
    completed: false
  },
  {
    id: "fu-2",
    content: "Use multiple methods (Telephone, WeChat, App platforms) for patient follow-up.",
    category: "Follow-up Method",
    completed: false
  },
  {
    id: "fu-3",
    content: "Conduct initial assessment within 24 hours post-surgery. Arrange voiding re-evaluation within 1\u20134 days if needed, with routine outpatient follow-up at 4\u20136 weeks.",
    category: "Follow-up Timing",
    isCritical: true,
    completed: false
  },
  {
    id: "fu-4",
    content: "Assess pain and function via telephone; perform wound inspection and residual urine measurement during outpatient follow-ups. Utilize a \u201Cgreen channel\u201D for complex complications.",
    category: "Follow-up Content",
    isCritical: true,
    completed: false
  }
];

export default function FollowUp() {
  const [currentPatient, setCurrentPatient] = useState<Patient | undefined>(undefined);

  return (
    <Layout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-primary tracking-tight">Follow-up Management</h1>
          <p className="text-muted-foreground mt-2">
            Post-operative continuity of care and outcome evaluation to ensure long-term recovery quality.
          </p>
        </div>

        <PatientCard 
          currentPatient={currentPatient}
          onPatientChange={setCurrentPatient}
        />

        <TaskList 
          title="Follow-up Tasks" 
          description="Key follow-up points and tasks at different post-operative stages"
          tasks={tasks}
          stage="Follow-up Phase"
          patientId={currentPatient?.id || "p1"}
        />
      </div>
    </Layout>
  );
}
