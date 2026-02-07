import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getModelMetrics, type ModelMetrics } from "@/lib/mock-ml";
import { useQuery } from "@tanstack/react-query";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Loader2, TrendingUp, Target, Activity, Database, GitBranch } from "lucide-react";
import heroImage from "@/assets/hero-agri.png";

export default function Overview() {
  const { data: metrics, isLoading } = useQuery({
    queryKey: ['metrics'],
    queryFn: getModelMetrics
  });

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="relative overflow-hidden rounded-xl bg-gradient-to-br from-slate-900 to-slate-800 text-white shadow-xl border border-white/10">
        <div className="absolute inset-0 opacity-20">
            <img src={heroImage} alt="Agri background" className="w-full h-full object-cover" />
        </div>
        <div className="relative z-10 p-8 md:p-12">
          <div className="max-w-2xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-medium border border-emerald-500/30">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              v2.4.0 Trained on 50k Samples
            </div>
            <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-white">
              Crop Yield Prediction Engine
            </h1>
            <p className="text-slate-300 text-lg leading-relaxed">
              Advanced machine learning pipeline leveraging historical climate data and soil composition 
              metrics to forecast agricultural output with 89% accuracy.
            </p>
          </div>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="border-t-4 border-t-emerald-500 shadow-sm hover:shadow-md transition-shadow">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <Target className="h-4 w-4" />
              R² Score (Accuracy)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold tracking-tight text-foreground">
              {isLoading ? <Loader2 className="h-6 w-6 animate-spin" /> : metrics?.r2}
            </div>
            <p className="text-xs text-emerald-600 mt-1 font-medium">+2.1% from last training</p>
          </CardContent>
        </Card>
        
        <Card className="border-t-4 border-t-sky-500 shadow-sm hover:shadow-md transition-shadow">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <Activity className="h-4 w-4" />
              MAE (Mean Abs Error)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold tracking-tight text-foreground">
              {isLoading ? <Loader2 className="h-6 w-6 animate-spin" /> : metrics?.mae}
            </div>
            <p className="text-xs text-muted-foreground mt-1">Tons per hectare variance</p>
          </CardContent>
        </Card>
        
        <Card className="border-t-4 border-t-amber-500 shadow-sm hover:shadow-md transition-shadow">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <TrendingUp className="h-4 w-4" />
              RMSE
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold tracking-tight text-foreground">
              {isLoading ? <Loader2 className="h-6 w-6 animate-spin" /> : metrics?.rmse}
            </div>
            <p className="text-xs text-muted-foreground mt-1">Lower is better</p>
          </CardContent>
        </Card>
      </div>

      {/* Feature Importance & Pipeline Info */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2 shadow-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <GitBranch className="h-5 w-5 text-primary" />
              Feature Importance
            </CardTitle>
            <CardDescription>
              Which variables impact crop yield predictions the most?
            </CardDescription>
          </CardHeader>
          <CardContent className="h-[350px]">
            {isLoading ? (
              <div className="h-full flex items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
              </div>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={metrics?.featureImportance} layout="vertical" margin={{ left: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} />
                  <XAxis type="number" hide />
                  <YAxis 
                    dataKey="name" 
                    type="category" 
                    tick={{ fill: 'hsl(var(--foreground))', fontSize: 12 }} 
                    width={100}
                  />
                  <Tooltip 
                    cursor={{ fill: 'hsl(var(--muted))', opacity: 0.2 }}
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                  />
                  <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={24}>
                    {metrics?.featureImportance.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={`hsl(var(--chart-${(index % 5) + 1}))`} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            )}
          </CardContent>
        </Card>

        <div className="space-y-4">
          <Card className="bg-slate-50 border-dashed">
            <CardHeader className="pb-3">
              <CardTitle className="text-base flex items-center gap-2">
                <Database className="h-4 w-4" />
                Data Pipeline
              </CardTitle>
            </CardHeader>
            <CardContent className="text-sm space-y-4">
              <div className="flex gap-3">
                <div className="flex flex-col items-center">
                  <div className="h-2 w-2 rounded-full bg-slate-300 my-1" />
                  <div className="w-0.5 h-full bg-slate-200" />
                </div>
                <div className="pb-4">
                  <p className="font-medium text-foreground">Data Collection</p>
                  <p className="text-muted-foreground text-xs">Aggregated from public FAO datasets (2015-2023)</p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="flex flex-col items-center">
                  <div className="h-2 w-2 rounded-full bg-slate-300 my-1" />
                  <div className="w-0.5 h-full bg-slate-200" />
                </div>
                <div className="pb-4">
                  <p className="font-medium text-foreground">Preprocessing</p>
                  <p className="text-muted-foreground text-xs">Missing value imputation, One-Hot Encoding for categorical regions</p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="flex flex-col items-center">
                  <div className="h-2 w-2 rounded-full bg-primary my-1" />
                </div>
                <div>
                  <p className="font-medium text-foreground">Model Training</p>
                  <p className="text-muted-foreground text-xs">Random Forest Regressor (n_estimators=100)</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}