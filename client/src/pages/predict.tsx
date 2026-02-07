import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useState } from "react";
import { predictYield, type PredictionResult, CROP_TYPES, REGIONS } from "@/lib/mock-ml";
import { Loader2, ArrowRight, Sprout, TrendingUp, AlertCircle, CheckCircle2 } from "lucide-react";
import { Slider } from "@/components/ui/slider";
import { Separator } from "@/components/ui/separator";

const formSchema = z.object({
  nitrogen: z.coerce.number().min(0).max(140),
  phosphorus: z.coerce.number().min(0).max(140),
  potassium: z.coerce.number().min(0).max(200),
  temperature: z.coerce.number().min(0).max(50),
  humidity: z.coerce.number().min(0).max(100),
  ph: z.coerce.number().min(0).max(14),
  rainfall: z.coerce.number().min(0).max(3000),
  crop: z.string().min(1, "Please select a crop"),
  region: z.string().min(1, "Please select a region"),
});

export default function Predict() {
  const [result, setResult] = useState<PredictionResult | null>(null);
  const [loading, setLoading] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      nitrogen: 90,
      phosphorus: 42,
      potassium: 43,
      temperature: 20,
      humidity: 82,
      ph: 6.5,
      rainfall: 202,
      crop: "",
      region: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setLoading(true);
    try {
      const data = await predictYield(values);
      setResult(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      {/* Input Form Column */}
      <div className="lg:col-span-7 space-y-6">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Predict Yield</h2>
          <p className="text-muted-foreground">Adjust soil and climate parameters to simulate crop output.</p>
        </div>
        
        <Card className="border-sidebar-border/50 shadow-sm">
          <CardContent className="p-6">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4 col-span-2">
                    <h3 className="font-medium text-sm text-primary flex items-center gap-2">
                      <Sprout className="h-4 w-4" /> 
                      Crop & Location
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="crop"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Crop Type</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue placeholder="Select crop" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                {CROP_TYPES.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="region"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Region</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue placeholder="Select region" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                {REGIONS.map(r => <SelectItem key={r} value={r}>{r}</SelectItem>)}
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                  </div>

                  <Separator className="col-span-2" />

                  <div className="space-y-4">
                    <h3 className="font-medium text-sm text-primary">Soil Composition</h3>
                    <FormField
                      control={form.control}
                      name="nitrogen"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Nitrogen (N) <span className="text-muted-foreground text-xs font-normal ml-1">kg/ha</span></FormLabel>
                          <FormControl>
                            <Input type="number" {...field} />
                          </FormControl>
                          <FormDescription className="text-xs">Ratio in soil</FormDescription>
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="phosphorus"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Phosphorus (P)</FormLabel>
                          <FormControl>
                            <Input type="number" {...field} />
                          </FormControl>
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="potassium"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Potassium (K)</FormLabel>
                          <FormControl>
                            <Input type="number" {...field} />
                          </FormControl>
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="space-y-4">
                    <h3 className="font-medium text-sm text-primary">Climate Conditions</h3>
                     <FormField
                      control={form.control}
                      name="temperature"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Temperature (°C)</FormLabel>
                          <FormControl>
                            <div className="space-y-2">
                              <Slider 
                                min={0} 
                                max={50} 
                                step={1} 
                                value={[field.value]} 
                                onValueChange={(val) => field.onChange(val[0])}
                              />
                              <div className="text-right text-xs text-muted-foreground">{field.value}°C</div>
                            </div>
                          </FormControl>
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="rainfall"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Rainfall (mm)</FormLabel>
                          <FormControl>
                            <Input type="number" {...field} />
                          </FormControl>
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="ph"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Soil pH</FormLabel>
                          <FormControl>
                            <Input type="number" step="0.1" {...field} />
                          </FormControl>
                        </FormItem>
                      )}
                    />
                  </div>
                </div>

                <div className="pt-4">
                  <Button type="submit" className="w-full" size="lg" disabled={loading}>
                    {loading ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Running Inference...
                      </>
                    ) : (
                      <>
                        Predict Yield
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </>
                    )}
                  </Button>
                </div>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>

      {/* Results Column */}
      <div className="lg:col-span-5 space-y-6">
         <div>
          <h2 className="text-2xl font-bold tracking-tight lg:text-transparent">Results</h2>
          <p className="text-muted-foreground lg:text-transparent">Placeholder</p>
        </div>

        {result ? (
          <div className="space-y-6 animate-in slide-in-from-right-4 duration-500 fade-in">
            <Card className="border-primary/20 bg-primary/5 overflow-hidden">
              <CardHeader className="bg-primary/10 border-b border-primary/10 pb-4">
                <CardTitle className="text-primary flex items-center gap-2">
                  <TrendingUp className="h-5 w-5" />
                  Yield Forecast
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-6 text-center">
                <div className="text-5xl font-bold tracking-tight text-foreground">
                  {result.yield} <span className="text-xl font-normal text-muted-foreground">tons/ha</span>
                </div>
                <div className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-emerald-600 bg-emerald-100 px-2 py-0.5 rounded-full">
                  <CheckCircle2 className="h-3 w-3" />
                  {(result.confidence * 100).toFixed(1)}% Confidence
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Inference Explanation</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {result.explanation}
                </p>
                
                <Separator />
                
                <div className="space-y-3">
                  <span className="text-xs font-semibold text-foreground uppercase tracking-wider">Key Drivers</span>
                  {result.factors.map((factor, i) => (
                    <div key={i} className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">{factor.name}</span>
                      <div className="flex items-center gap-2">
                         <div className={`h-2 rounded-full ${factor.direction === 'positive' ? 'bg-emerald-500' : 'bg-red-500'}`} style={{ width: `${factor.impact * 100}px`}} />
                         <span className="text-xs font-mono">{factor.direction === 'positive' ? '+' : '-'}{(factor.impact * 10).toFixed(1)}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        ) : (
          <div className="h-[400px] border-2 border-dashed border-muted-foreground/20 rounded-xl flex flex-col items-center justify-center text-muted-foreground p-8 text-center bg-slate-50/50">
            <Sprout className="h-12 w-12 mb-4 opacity-20" />
            <h3 className="font-medium text-foreground">Ready to Forecast</h3>
            <p className="text-sm mt-2 max-w-[250px]">
              Fill out the parameters and run the model to see yield predictions and explanations.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}