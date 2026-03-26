import { User, Phone, FileText, Calendar, ChevronDown, Info, Clock, Droplets, Stethoscope, Activity } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

export interface Patient {
  id: string;
  name: string; // Display name (e.g., "Zhang XX")
  hospitalId: string;
  phone: string;
  surgeryDate: string;
  status: "Pending" | "In Surgery" | "Post-op" | "Discharged";
  // New fields for detailed info
  surgeryName?: string;
  surgeon?: string;
  surgeryDuration?: string;
  bloodLoss?: string;
}

interface PatientCardProps {
  currentPatient?: Patient;
  onPatientChange?: (patient: Patient) => void;
}

// Mock data for patients with detailed info
const mockPatients: Patient[] = [
  {
    id: "p1",
    name: "Zhang XX",
    hospitalId: "000012345",
    phone: "19812345678",
    surgeryDate: "2026-01-15",
    status: "Pending",
    surgeryName: "Ureteroscopic Lithotripsy (URL)",
    surgeon: "Dr. Li",
    surgeryDuration: "Est. 45 mins",
    bloodLoss: "Est. <10ml"
  },
  {
    id: "p2",
    name: "Li XX",
    hospitalId: "000012346",
    phone: "19887654321",
    surgeryDate: "2026-01-15",
    status: "In Surgery",
    surgeryName: "Transurethral Resection of Bladder Tumor (TURBT)",
    surgeon: "Dr. Wang",
    surgeryDuration: "Ongoing (30 mins elapsed)",
    bloodLoss: "Monitoring"
  },
  {
    id: "p3",
    name: "Wang XX",
    hospitalId: "000012347",
    phone: "19811223344",
    surgeryDate: "2026-01-14",
    status: "Post-op",
    surgeryName: "Laparoscopic High Ligation of Varicocele",
    surgeon: "Dr. Zhang",
    surgeryDuration: "55 mins",
    bloodLoss: "15ml"
  }
];

function formatDateToEnglish(dateStr: string) {
  try {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  } catch (e) {
    return dateStr;
  }
}

export default function PatientCard({ currentPatient, onPatientChange }: PatientCardProps) {
  // Use the first patient as default if none provided
  const patient = currentPatient || mockPatients[0];

  return (
    <Card className="mb-6 bg-gradient-to-r from-primary/5 to-transparent border-l-4 border-l-primary">
      <CardContent className="p-4 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
              <User className="h-6 w-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-bold text-foreground flex items-center gap-2">
                  {patient.name}
                  <span className="text-xs font-normal px-2 py-0.5 rounded-full bg-primary/10 text-primary">
                    Surgery Date: {formatDateToEnglish(patient.surgeryDate)}
                  </span>
                </h2>
                
                {onPatientChange && (
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="sm" className="h-6 w-6 p-0 rounded-full">
                        <ChevronDown className="h-4 w-4 text-muted-foreground" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="start">
                      {mockPatients.map((p) => (
                        <DropdownMenuItem 
                          key={p.id} 
                          onClick={() => onPatientChange(p)}
                          className="flex flex-col items-start gap-1 cursor-pointer"
                        >
                          <span className="font-medium">{p.name}</span>
                          <span className="text-xs text-muted-foreground">ID: {p.hospitalId}</span>
                        </DropdownMenuItem>
                      ))}
                    </DropdownMenuContent>
                  </DropdownMenu>
                )}
              </div>
              
              <div className="flex flex-wrap gap-x-4 gap-y-1 mt-1 text-sm text-muted-foreground">
                <span className="flex items-center gap-1">
                  <FileText className="h-3.5 w-3.5" />
                  ID: <span className="font-mono text-foreground">{patient.hospitalId}</span>
                </span>
                <span className="flex items-center gap-1">
                  <Phone className="h-3.5 w-3.5" />
                  Tel: <span className="font-mono text-foreground">{patient.phone}</span>
                </span>
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-3 pl-16 sm:pl-0">
            <Dialog>
              <DialogTrigger asChild>
                <Button variant="outline" size="sm" className="gap-1">
                  <Info className="h-4 w-4" />
                  Details
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                  <DialogTitle>Patient Details</DialogTitle>
                  <DialogDescription>
                    {patient.name} (ID: {patient.hospitalId})
                  </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <Activity className="h-5 w-5 text-primary mt-0.5" />
                      <div>
                        <p className="text-sm font-medium text-muted-foreground">Surgery Name</p>
                        <p className="text-base font-semibold">{patient.surgeryName || "N/A"}</p>
                      </div>
                    </div>
                    <Separator />
                    <div className="flex items-start gap-3">
                      <Stethoscope className="h-5 w-5 text-primary mt-0.5" />
                      <div>
                        <p className="text-sm font-medium text-muted-foreground">Surgeon</p>
                        <p className="text-base">{patient.surgeon || "N/A"}</p>
                      </div>
                    </div>
                    <Separator />
                    <div className="grid grid-cols-2 gap-4">
                      <div className="flex items-start gap-3">
                        <Clock className="h-5 w-5 text-primary mt-0.5" />
                        <div>
                          <p className="text-sm font-medium text-muted-foreground">Duration</p>
                          <p className="text-base">{patient.surgeryDuration || "N/A"}</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <Droplets className="h-5 w-5 text-primary mt-0.5" />
                        <div>
                          <p className="text-sm font-medium text-muted-foreground">Blood Loss</p>
                          <p className="text-base">{patient.bloodLoss || "N/A"}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </DialogContent>
            </Dialog>

            <div className="text-right hidden sm:block">
              <p className="text-xs text-muted-foreground">Status</p>
              <p className="text-sm font-medium">{patient.status}</p>
            </div>
            <div className="h-10 w-10 rounded-lg bg-background border flex items-center justify-center text-muted-foreground">
              <Calendar className="h-5 w-5" />
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
