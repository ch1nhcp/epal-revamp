import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function HomePage() {
  return (
    <div className="container p-16">
      <h1 className="mb-8 text-3xl font-bold">Welcome to Epal</h1>
      
      <Card className="max-w-lg">
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span>Word of the Day</span>
            <span className="text-sm font-normal text-muted-foreground">
              {new Date().toLocaleDateString()}
            </span>
          </CardTitle>
          <CardDescription>Expand your vocabulary daily</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <h3 className="text-2xl font-bold text-primary">serendipity</h3>
            <p className="text-sm text-muted-foreground">/ˌserənˈdipəti/</p>
          </div>
          
          <div className="space-y-2">
            <p className="font-medium">Definition:</p>
            <p className="text-muted-foreground">
              The occurrence and development of events by chance in a happy or beneficial way.
            </p>
          </div>
          
          <div className="space-y-2">
            <p className="font-medium">Example:</p>
            <p className="text-muted-foreground italic">
              Finding this perfect apartment was pure serendipity—I wasn&apos;t even looking to move!
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
