"use client";

import { Settings2, Play, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Category } from "@/types/quiz";

interface SetupProps {
  categories: Category[];
  isCategoriesLoading: boolean;
  config: { amount: string; categoryId: string };
  setConfig: React.Dispatch<
    React.SetStateAction<{ amount: string; categoryId: string }>
  >;
  onStart: () => void;
}

export function Setup({
  categories,
  isCategoriesLoading,
  config,
  setConfig,
  onStart,
}: SetupProps) {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 bg-zinc-50 font-sans">
      <Card className="w-full max-w-md border-none shadow-2xl bg-white overflow-hidden">
        <div className="h-2 bg-primary/10" />
        <CardHeader className="text-center pt-8 px-6">
          <div className="flex justify-center mb-4">
            <div className="p-3 bg-primary/10 rounded-2xl transition-transform hover:scale-110">
              <Settings2 className="w-10 h-10 text-primary" />
            </div>
          </div>
          <CardTitle className="text-3xl font-black tracking-tight text-zinc-900">
            Quiz Setup
          </CardTitle>
          <CardDescription className="text-base text-zinc-500 font-medium">
            Customize your challenge
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-8 py-6 px-6">
          <div className="space-y-3">
            <label className="text-sm font-black text-zinc-800 uppercase tracking-widest flex items-center gap-2">
              <span className="w-1 h-4 bg-primary rounded-full" />
              Category
            </label>
            <Select
              disabled={isCategoriesLoading}
              value={config.categoryId}
              onValueChange={(val) =>
                setConfig((prev) => ({ ...prev, categoryId: val }))
              }
            >
              <SelectTrigger className="h-12 w-full mt-2 text-zinc-700 bg-zinc-50 border-zinc-200 rounded-xl focus:ring-primary/20 transition-all font-medium">
                <SelectValue
                  placeholder={
                    isCategoriesLoading
                      ? "Loading categories..."
                      : "Select a category"
                  }
                />
              </SelectTrigger>
              <SelectContent className="rounded-xl shadow-xl border-zinc-100 max-h-[300px]">
                {categories.map((cat) => (
                  <SelectItem
                    key={cat.id}
                    value={cat.id.toString()}
                    className="rounded-lg focus:bg-primary/10 focus:text-primary py-3"
                  >
                    {cat.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-3">
            <label className="text-sm font-black text-zinc-800 uppercase tracking-widest flex items-center gap-2">
              <span className="w-1 h-4 bg-primary rounded-full" />
              Questions
            </label>
            <Tabs
              value={config.amount}
              onValueChange={(val) =>
                setConfig((prev) => ({ ...prev, amount: val }))
              }
              className="w-full"
            >
              <TabsList className="grid grid-cols-3 h-14 bg-zinc-100 p-1.5 w-full rounded-xl">
                {["10", "20", "30"].map((num) => (
                  <TabsTrigger
                    key={num}
                    value={num}
                    className="rounded-lg font-black text-zinc-500 data-[state=active]:bg-white data-[state=active]:text-primary data-[state=active]:shadow-md transition-all text-base"
                  >
                    {num}
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>
          </div>
        </CardContent>
        <CardFooter className="pb-8 px-6">
          <Button
            disabled={isCategoriesLoading}
            onClick={onStart}
            className="w-full h-14 text-lg font-black shadow-lg shadow-primary/20 transition-all hover:translate-y-[-2px] active:scale-[0.98] rounded-xl bg-primary hover:bg-primary/90"
          >
            {isCategoriesLoading ? (
              <Loader2 className="w-5 h-5 animate-spin mr-2" />
            ) : (
              <Play className="w-5 h-5 mr-2 fill-current" />
            )}
            Start Quiz
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
