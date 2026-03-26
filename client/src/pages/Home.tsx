import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Activity, Users, AlertTriangle, ThumbsUp, Clock, Building2, Shield } from "lucide-react";
import Layout from "@/components/Layout";

export default function Home() {
  return (
    <Layout>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-primary">Nursing Management Dashboard</h1>
          <p className="text-muted-foreground mt-2">
            Real-time monitoring of key quality indicators for day surgery, facilitating refined management.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card className="border-l-4 border-l-blue-500">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Patient Turnover Rate</CardTitle>
              <Activity className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">128%</div>
              <p className="text-xs text-muted-foreground mt-1">
                <span className="text-green-500 font-medium">↗ +2.5%</span> vs last month
              </p>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-red-500">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Complication Rate</CardTitle>
              <AlertTriangle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">0.8%</div>
              <p className="text-xs text-muted-foreground mt-1">
                <span className="text-green-500 font-medium">↙ -0.2%</span> vs last month
              </p>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-green-500">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Patient Satisfaction</CardTitle>
              <ThumbsUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">98.5</div>
              <p className="text-xs text-muted-foreground mt-1">
                <span className="text-green-500 font-medium">↗ +1.2</span> vs last month
              </p>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-orange-500">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Avg Length of Stay</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-orange-600">22h</div>
              <p className="text-xs text-muted-foreground mt-1">
                <span className="text-green-500 font-medium">↙ -2h</span> vs last month
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
          <Card className="col-span-4">
            <CardHeader>
              <CardTitle>Weekly Surgery Volume Trend</CardTitle>
            </CardHeader>
            <CardContent className="pl-2">
              <div className="h-[200px] w-full flex items-end justify-between px-4 gap-2">
                {[12, 15, 18, 14, 16, 8, 5].map((h, i) => (
                  <div key={i} className="flex flex-col items-center gap-2 w-full">
                    <div 
                      className="w-full bg-primary/90 rounded-t-sm hover:bg-primary transition-colors"
                      style={{ height: `${h * 10}px` }}
                    />
                    <span className="text-xs text-muted-foreground">
                      {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][i]}
                    </span>
                  </div>
                ))}
              </div>
              <p className="text-xs text-muted-foreground mt-4 text-center">Daily completed day surgery cases</p>
            </CardContent>
          </Card>

          <Card className="col-span-3">
            <CardHeader>
              <CardTitle>Satisfaction Score Trend</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[200px] w-full relative flex items-end">
                <svg className="w-full h-full overflow-visible" preserveAspectRatio="none" viewBox="0 0 100 100">
                  <path
                    d="M0,80 C20,60 40,90 60,50 S80,40 100,20"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="text-green-600"
                  />
                </svg>
                <div className="absolute inset-0 flex justify-between items-end text-xs text-muted-foreground pb-[-20px]">
                  <span>Jan</span>
                  <span>Feb</span>
                  <span>Mar</span>
                  <span>Apr</span>
                  <span>May</span>
                  <span>Jun</span>
                </div>
              </div>
              <p className="text-xs text-muted-foreground mt-4 text-center">Patient satisfaction score changes over the last 6 months</p>
            </CardContent>
          </Card>
        </div>

        {/* Nursing Organization Management */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Building2 className="h-5 w-5 text-primary" />
              <CardTitle>Nursing Organization Management</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex gap-3 p-3 rounded-lg bg-muted/50">
                <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground text-xs font-bold">1</div>
                <p className="text-sm leading-relaxed">Establish a day-surgery quality management structure under the Medical Quality Management Committee, and form a nursing management team led by the Nursing Department and relevant nursing units.</p>
              </div>
              <div className="flex gap-3 p-3 rounded-lg bg-muted/50">
                <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground text-xs font-bold">2</div>
                <p className="text-sm leading-relaxed">Define nursing roles according to the characteristics of day surgery, ensure that nurses have the required professional competencies, knowledge, and skills, and adjust staffing dynamically according to clinical needs.</p>
              </div>
              <div className="flex gap-3 p-3 rounded-lg bg-muted/50">
                <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground text-xs font-bold">3</div>
                <p className="text-sm leading-relaxed">Provide professional training for day-surgery nurses across the entire care pathway, including patient education, perioperative management, safe discharge, and post-discharge care.</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Nursing Quality Management */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Shield className="h-5 w-5 text-primary" />
              <CardTitle>Nursing Quality Management</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex gap-3 p-3 rounded-lg bg-muted/50">
                <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground text-xs font-bold">1</div>
                <p className="text-sm leading-relaxed">Implement a comprehensive quality and safety guarantee system to achieve homogeneous management.</p>
              </div>
              <div className="flex gap-3 p-3 rounded-lg bg-muted/50">
                <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground text-xs font-bold">2</div>
                <p className="text-sm leading-relaxed">Maintain the privacy and dignity of patients at all times.</p>
              </div>
              <div className="flex gap-3 p-3 rounded-lg bg-muted/50">
                <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground text-xs font-bold">3</div>
                <p className="text-sm leading-relaxed">Document the full perioperative continuum and systematically collect data on turnover, outcomes, and cost-effectiveness for quality control analysis.</p>
              </div>
              <div className="flex gap-3 p-3 rounded-lg bg-muted/50">
                <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground text-xs font-bold">4</div>
                <p className="text-sm leading-relaxed">Build an indicator system to quickly identify safety defects and standardize day surgery care.</p>
              </div>
              <div className="flex gap-3 p-3 rounded-lg bg-muted/50">
                <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground text-xs font-bold">5</div>
                <p className="text-sm leading-relaxed">Implement a centralized information platform covering admission, evaluation, scheduling, treatment, and follow-up.</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}
