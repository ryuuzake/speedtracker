import {
  NotificationBell,
  NotificationCenter,
} from "@/components/notification-system";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { createFileRoute } from "@tanstack/react-router";
import {
  Activity,
  Download,
  Upload,
  Wifi,
  Clock,
  Play,
  Pause,
} from "lucide-react";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary">
                <Activity className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-xl font-semibold text-foreground">
                  Speedtest Tracker
                </h1>
                <p className="text-sm text-muted-foreground">
                  Monitor your internet performance
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <NotificationBell />
              <Badge variant={autoTest ? "default" : "secondary"}>
                {autoTest ? "Auto Testing" : "Manual"}
              </Badge>
              <Button
                onClick={runSpeedTest}
                disabled={isRunning}
                className="flex items-center gap-2"
              >
                {isRunning ? (
                  <>
                    <Pause className="w-4 h-4" />
                    Testing...
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4" />
                    Run Test
                  </>
                )}
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-6 py-8">
        {/* Current Test Status */}
        {isRunning && currentTest && (
          <Card className="mb-8 border-primary/20 bg-primary/5">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="w-5 h-5 animate-pulse text-primary" />
                Speed Test in Progress
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-foreground">
                    {currentTest.ping
                      ? `${currentTest.ping.toFixed(1)}ms`
                      : "—"}
                  </div>
                  <div className="text-sm text-muted-foreground">Ping</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-foreground">
                    {currentTest.downloadSpeed
                      ? `${currentTest.downloadSpeed.toFixed(1)} Mbps`
                      : "—"}
                  </div>
                  <div className="text-sm text-muted-foreground">Download</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-foreground">
                    {currentTest.uploadSpeed
                      ? `${currentTest.uploadSpeed.toFixed(1)} Mbps`
                      : "—"}
                  </div>
                  <div className="text-sm text-muted-foreground">Upload</div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Latest Download
              </CardTitle>
              <Download className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {latestResult
                  ? `${latestResult.downloadSpeed.toFixed(1)} Mbps`
                  : "—"}
              </div>
              <p className="text-xs text-muted-foreground">
                Avg: {avgDownload > 0 ? `${avgDownload.toFixed(1)} Mbps` : "—"}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Latest Upload
              </CardTitle>
              <Upload className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {latestResult
                  ? `${latestResult.uploadSpeed.toFixed(1)} Mbps`
                  : "—"}
              </div>
              <p className="text-xs text-muted-foreground">
                Avg: {avgUpload > 0 ? `${avgUpload.toFixed(1)} Mbps` : "—"}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Latest Ping</CardTitle>
              <Wifi className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {latestResult ? `${latestResult.ping.toFixed(1)}ms` : "—"}
              </div>
              <p className="text-xs text-muted-foreground">
                {latestResult && latestResult.ping < 50
                  ? "Excellent"
                  : latestResult && latestResult.ping < 100
                    ? "Good"
                    : "Poor"}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Tests</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{testResults.length}</div>
              <p className="text-xs text-muted-foreground">
                {latestResult
                  ? `Last: ${latestResult.timestamp.toLocaleDateString()}`
                  : "No tests yet"}
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="dashboard" className="space-y-6">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
            <TabsTrigger value="history">History</TabsTrigger>
            <TabsTrigger value="notifications">Notifications</TabsTrigger>
            <TabsTrigger value="admin">Admin</TabsTrigger>
            <TabsTrigger value="settings">Settings</TabsTrigger>
          </TabsList>

          <TabsContent value="dashboard" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <SpeedChart results={testResults} />
              <RecentTests results={testResults.slice(0, 10)} />
            </div>
          </TabsContent>

          <TabsContent value="history">
            <TestHistory results={testResults} />
          </TabsContent>

          <TabsContent value="notifications">
            <NotificationCenter />
          </TabsContent>

          <TabsContent value="admin">
            <AdminInterface
              results={testResults}
              onClearResults={handleClearResults}
              onExportResults={handleExportResults}
            />
          </TabsContent>

          <TabsContent value="settings">
            <Card>
              <CardHeader>
                <CardTitle>Settings</CardTitle>
                <CardDescription>
                  Configure your speed test preferences
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium">Automatic Testing</h4>
                    <p className="text-sm text-muted-foreground">
                      Run tests automatically every hour
                    </p>
                  </div>
                  <Button
                    variant={autoTest ? "default" : "outline"}
                    onClick={() => setAutoTest(!autoTest)}
                  >
                    {autoTest ? "Enabled" : "Disabled"}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
