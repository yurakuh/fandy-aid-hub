import { Play, ShoppingCart, Package, Store, DollarSign } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";

export default function Demos() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
          Live Demos
        </h1>
        <p className="text-lg text-muted-foreground">
          See Fandy in action with interactive demonstrations of our checkout charity platform.
        </p>
      </div>

      <Tabs defaultValue="customer-funded" className="w-full">
        <TabsList className="grid w-full grid-cols-2 lg:grid-cols-4">
          <TabsTrigger value="customer-funded">
            <DollarSign className="h-4 w-4 mr-2" />
            Customer-Funded
          </TabsTrigger>
          <TabsTrigger value="store-funded">
            <Store className="h-4 w-4 mr-2" />
            Store-Funded
          </TabsTrigger>
          <TabsTrigger value="product-page">
            <Package className="h-4 w-4 mr-2" />
            Product Page
          </TabsTrigger>
          <TabsTrigger value="cart-page">
            <ShoppingCart className="h-4 w-4 mr-2" />
            Cart Page
          </TabsTrigger>
        </TabsList>

        <TabsContent value="customer-funded" className="space-y-4">
          <Card className="border-primary/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Play className="h-5 w-5 text-primary" />
                Customer-Funded Campaign Demo
              </CardTitle>
              <CardDescription>
                Watch how customers can add donations at checkout, choosing their preferred charity and contribution amount.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="aspect-video bg-muted rounded-lg flex items-center justify-center border border-border">
                <div className="text-center space-y-2">
                  <Play className="h-12 w-12 text-muted-foreground mx-auto" />
                  <p className="text-muted-foreground">Demo Video Coming Soon</p>
                </div>
              </div>
              <div className="space-y-2">
                <h3 className="font-semibold">What you'll see:</h3>
                <ul className="list-disc list-inside text-muted-foreground space-y-1">
                  <li>Donation prompt appearing at checkout</li>
                  <li>Customer selecting a local charity</li>
                  <li>Flexible donation amount options</li>
                  <li>Impact messaging and transparency</li>
                </ul>
              </div>
              <Button className="w-full">Try Interactive Demo</Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="store-funded" className="space-y-4">
          <Card className="border-primary/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Play className="h-5 w-5 text-primary" />
                Store-Funded Campaign Demo
              </CardTitle>
              <CardDescription>
                See how merchants can automatically donate a percentage of sales to charity without customer action.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="aspect-video bg-muted rounded-lg flex items-center justify-center border border-border">
                <div className="text-center space-y-2">
                  <Play className="h-12 w-12 text-muted-foreground mx-auto" />
                  <p className="text-muted-foreground">Demo Video Coming Soon</p>
                </div>
              </div>
              <div className="space-y-2">
                <h3 className="font-semibold">What you'll see:</h3>
                <ul className="list-disc list-inside text-muted-foreground space-y-1">
                  <li>Automatic donation calculation per order</li>
                  <li>Impact badge on product pages</li>
                  <li>Real-time contribution tracking</li>
                  <li>Monthly donation summaries</li>
                </ul>
              </div>
              <Button className="w-full">Try Interactive Demo</Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="product-page" className="space-y-4">
          <Card className="border-primary/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Play className="h-5 w-5 text-primary" />
                Product Page Integration Demo
              </CardTitle>
              <CardDescription>
                Experience how Fandy seamlessly integrates donation options into product pages using app blocks.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="aspect-video bg-muted rounded-lg flex items-center justify-center border border-border">
                <div className="text-center space-y-2">
                  <Play className="h-12 w-12 text-muted-foreground mx-auto" />
                  <p className="text-muted-foreground">Demo Video Coming Soon</p>
                </div>
              </div>
              <div className="space-y-2">
                <h3 className="font-semibold">What you'll see:</h3>
                <ul className="list-disc list-inside text-muted-foreground space-y-1">
                  <li>Donation widget on product page</li>
                  <li>Customizable placement and styling</li>
                  <li>Impact messaging integration</li>
                  <li>Mobile-responsive design</li>
                </ul>
              </div>
              <Button className="w-full">Try Interactive Demo</Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="cart-page" className="space-y-4">
          <Card className="border-primary/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Play className="h-5 w-5 text-primary" />
                Cart Page Integration Demo
              </CardTitle>
              <CardDescription>
                See how donation options appear in the shopping cart before checkout.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="aspect-video bg-muted rounded-lg flex items-center justify-center border border-border">
                <div className="text-center space-y-2">
                  <Play className="h-12 w-12 text-muted-foreground mx-auto" />
                  <p className="text-muted-foreground">Demo Video Coming Soon</p>
                </div>
              </div>
              <div className="space-y-2">
                <h3 className="font-semibold">What you'll see:</h3>
                <ul className="list-disc list-inside text-muted-foreground space-y-1">
                  <li>Donation line item in cart</li>
                  <li>Quick charity selection</li>
                  <li>Donation amount adjustment</li>
                  <li>Cart total with donation included</li>
                </ul>
              </div>
              <Button className="w-full">Try Interactive Demo</Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <Card className="border-accent/30 bg-gradient-to-br from-primary/5 to-accent/5">
        <CardContent className="pt-6">
          <p className="text-center text-foreground">
            Want to see Fandy in your own store? <a href="/getting-started" className="text-primary hover:underline font-semibold">Get started now</a> or <a href="/contact" className="text-primary hover:underline font-semibold">contact our team</a> for a personalized demo.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
