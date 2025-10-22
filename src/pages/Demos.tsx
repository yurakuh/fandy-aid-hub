import { useState } from "react";
import { Play, Heart, Check, Percent, DollarSign, Store, Coins } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

const causes = [
  {
    id: 1,
    name: "Pets",
    organizations: 106,
    raised: "$5440.63",
    image: "https://images.unsplash.com/photo-1450778869180-41d0601e046e?w=400&h=300&fit=crop"
  },
  {
    id: 2,
    name: "Visual Arts",
    organizations: 108,
    raised: "$5600.91",
    image: "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=400&h=300&fit=crop"
  },
  {
    id: 3,
    name: "Austin Pets Alive",
    location: "Austin",
    raised: "$761.52",
    image: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=400&h=300&fit=crop"
  }
];

function RoundUpDemo() {
  const [orderTotal] = useState(47.23);
  const roundUpAmount = (Math.ceil(orderTotal) - orderTotal).toFixed(2);
  const [confirmed, setConfirmed] = useState(false);
  const [selectedCause, setSelectedCause] = useState<number>(1);

  return (
    <div className="max-w-md mx-auto">
      <Card className="border-border">
        <CardContent className="pt-6 space-y-4">
          <div className="text-center space-y-2">
            <h3 className="text-2xl font-bold">ROUND UP FOR GOOD</h3>
            <p className="text-muted-foreground">
              Round up your order total and donate the difference
            </p>
          </div>

          <div className="bg-primary/5 border border-primary/20 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium">Your Order</span>
              <span className="text-lg font-bold">${orderTotal}</span>
            </div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium">Rounded To</span>
              <span className="text-lg font-bold">${Math.ceil(orderTotal).toFixed(2)}</span>
            </div>
            <div className="flex items-center justify-between text-primary">
              <span className="text-sm font-medium">Round-Up Donation</span>
              <span className="text-lg font-bold">${roundUpAmount}</span>
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-xs text-muted-foreground">Supporting:</p>
            <div className="grid gap-2">
              {causes.slice(0, 2).map((cause) => (
                <button
                  key={cause.id}
                  onClick={() => setSelectedCause(cause.id)}
                  className={cn(
                    "flex items-center gap-2 p-2 rounded border text-left transition-all",
                    selectedCause === cause.id
                      ? "border-primary bg-primary/5"
                      : "border-border hover:border-primary/50"
                  )}
                >
                  <img
                    src={cause.image}
                    alt={cause.name}
                    className="w-10 h-10 rounded object-cover"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium">{cause.name}</p>
                    <p className="text-xs text-muted-foreground">{cause.raised} raised</p>
                  </div>
                  {selectedCause === cause.id && (
                    <Check className="h-4 w-4 text-primary flex-shrink-0" />
                  )}
                </button>
              ))}
            </div>
          </div>

          {confirmed && (
            <div className="text-center text-sm text-primary font-medium animate-fade-in">
              Thank you! Your round-up donation has been added.
            </div>
          )}

          <Button
            onClick={() => {
              setConfirmed(true);
              setTimeout(() => setConfirmed(false), 3000);
            }}
            className="w-full"
            size="lg"
          >
            <Coins className="h-4 w-4 mr-2" />
            Add Round-Up Donation
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}

function CustomAmountDemo() {
  const [donationAmount, setDonationAmount] = useState<string>("5.00");
  const [selectedCause, setSelectedCause] = useState<number>(1);
  const [confirmed, setConfirmed] = useState(false);

  return (
    <div className="max-w-md mx-auto">
      <Card className="border-border">
        <CardContent className="pt-6 space-y-4">
          <div className="text-center space-y-2">
            <h3 className="text-2xl font-bold">CHOOSE YOUR IMPACT</h3>
            <p className="text-muted-foreground">
              Enter any amount you'd like to donate
            </p>
          </div>

          <div className="space-y-3">
            <div className="space-y-2">
              <label className="text-sm font-medium">Donation Amount</label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">$</span>
                <Input
                  type="number"
                  value={donationAmount}
                  onChange={(e) => setDonationAmount(e.target.value)}
                  className="pl-7"
                  step="0.01"
                  min="0.01"
                />
              </div>
            </div>

            <div className="grid grid-cols-4 gap-2">
              {[5, 10, 25, 50].map((amount) => (
                <button
                  key={amount}
                  onClick={() => setDonationAmount(amount.toFixed(2))}
                  className="py-2 rounded border border-border bg-card hover:border-primary/50 text-sm font-medium transition-all"
                >
                  ${amount}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-xs text-muted-foreground">Select a cause:</p>
            <div className="grid gap-2">
              {causes.map((cause) => (
                <button
                  key={cause.id}
                  onClick={() => setSelectedCause(cause.id)}
                  className={cn(
                    "flex items-center gap-2 p-2 rounded border text-left transition-all",
                    selectedCause === cause.id
                      ? "border-primary bg-primary/5"
                      : "border-border hover:border-primary/50"
                  )}
                >
                  <img
                    src={cause.image}
                    alt={cause.name}
                    className="w-10 h-10 rounded object-cover"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium">{cause.name}</p>
                    <p className="text-xs text-muted-foreground">{cause.raised} raised</p>
                  </div>
                  {selectedCause === cause.id && (
                    <Check className="h-4 w-4 text-primary flex-shrink-0" />
                  )}
                </button>
              ))}
            </div>
          </div>

          {confirmed && (
            <div className="text-center text-sm text-primary font-medium animate-fade-in">
              Thank you for your ${donationAmount} donation!
            </div>
          )}

          <Button
            onClick={() => {
              setConfirmed(true);
              setTimeout(() => setConfirmed(false), 3000);
            }}
            className="w-full"
            size="lg"
            disabled={!donationAmount || parseFloat(donationAmount) <= 0}
          >
            <Heart className="h-4 w-4 mr-2" />
            Donate ${donationAmount || "0.00"}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}

function PercentDemo() {
  const [orderTotal] = useState(85.50);
  const [percentage, setPercentage] = useState<number>(5);
  const [selectedCause, setSelectedCause] = useState<number>(1);
  const [confirmed, setConfirmed] = useState(false);
  const donationAmount = (orderTotal * percentage / 100).toFixed(2);

  return (
    <div className="max-w-md mx-auto">
      <Card className="border-border">
        <CardContent className="pt-6 space-y-4">
          <div className="text-center space-y-2">
            <h3 className="text-2xl font-bold">PERCENTAGE-BASED GIVING</h3>
            <p className="text-muted-foreground">
              Donate a percentage of your order total
            </p>
          </div>

          <div className="bg-primary/5 border border-primary/20 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium">Your Order</span>
              <span className="text-lg font-bold">${orderTotal}</span>
            </div>
            <div className="flex items-center justify-between text-primary">
              <span className="text-sm font-medium">Your Donation ({percentage}%)</span>
              <span className="text-lg font-bold">${donationAmount}</span>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Choose Percentage</label>
            <div className="grid grid-cols-5 gap-2">
              {[1, 2, 5, 10, 15].map((pct) => (
                <button
                  key={pct}
                  onClick={() => setPercentage(pct)}
                  className={cn(
                    "py-2 rounded border text-sm font-medium transition-all",
                    percentage === pct
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-card hover:border-primary/50"
                  )}
                >
                  {pct}%
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-xs text-muted-foreground">Supporting:</p>
            <div className="grid gap-2">
              {causes.slice(0, 2).map((cause) => (
                <button
                  key={cause.id}
                  onClick={() => setSelectedCause(cause.id)}
                  className={cn(
                    "flex items-center gap-2 p-2 rounded border text-left transition-all",
                    selectedCause === cause.id
                      ? "border-primary bg-primary/5"
                      : "border-border hover:border-primary/50"
                  )}
                >
                  <img
                    src={cause.image}
                    alt={cause.name}
                    className="w-10 h-10 rounded object-cover"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium">{cause.name}</p>
                    <p className="text-xs text-muted-foreground">{cause.raised} raised</p>
                  </div>
                  {selectedCause === cause.id && (
                    <Check className="h-4 w-4 text-primary flex-shrink-0" />
                  )}
                </button>
              ))}
            </div>
          </div>

          {confirmed && (
            <div className="text-center text-sm text-primary font-medium animate-fade-in">
              Thank you! {percentage}% donation added to your order.
            </div>
          )}

          <Button
            onClick={() => {
              setConfirmed(true);
              setTimeout(() => setConfirmed(false), 3000);
            }}
            className="w-full"
            size="lg"
          >
            <Percent className="h-4 w-4 mr-2" />
            Add {percentage}% Donation
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}

function StoreFundedDemo() {
  const [orderTotal] = useState(49.99);
  const donationPercentage = 3;
  const donationAmount = (orderTotal * donationPercentage / 100).toFixed(2);

  return (
    <div className="max-w-md mx-auto">
      <Card className="border-border">
        <CardContent className="pt-6 space-y-4">
          <div className="text-center space-y-2">
            <h3 className="text-2xl font-bold">WE GIVE BACK WITH EVERY ORDER</h3>
            <p className="text-muted-foreground">
              {donationPercentage}% of every purchase supports local charities
            </p>
          </div>

          <div className="bg-primary/5 border border-primary/20 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium">Your Order Total</span>
              <span className="text-lg font-bold">${orderTotal}</span>
            </div>
            <div className="flex items-center justify-between text-primary">
              <span className="text-sm font-medium">Our Donation</span>
              <span className="text-lg font-bold">${donationAmount}</span>
            </div>
          </div>

          <div className="space-y-3">
            <p className="text-sm text-center text-muted-foreground">
              This month, we're supporting:
            </p>
            <div className="border border-border rounded-lg p-3">
              <div className="flex gap-3 items-start">
                <img
                  src={causes[0].image}
                  alt={causes[0].name}
                  className="w-16 h-16 rounded object-cover"
                />
                <div className="flex-1">
                  <h4 className="font-semibold text-sm">{causes[0].name}</h4>
                  <p className="text-xs text-muted-foreground">
                    {causes[0].organizations} Organizations
                  </p>
                  <p className="text-xs text-primary font-medium mt-1">
                    {causes[0].raised} raised this month
                  </p>
                </div>
              </div>
            </div>
          </div>

          <Button className="w-full" size="lg">
            <Store className="h-4 w-4 mr-2" />
            Complete Purchase
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}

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

      <Tabs defaultValue="round-up" className="w-full">
        <TabsList className="grid w-full grid-cols-2 lg:grid-cols-4">
          <TabsTrigger value="round-up">
            <Coins className="h-4 w-4 mr-2" />
            Round-Up
          </TabsTrigger>
          <TabsTrigger value="custom-amount">
            <DollarSign className="h-4 w-4 mr-2" />
            Custom Amount
          </TabsTrigger>
          <TabsTrigger value="percent">
            <Percent className="h-4 w-4 mr-2" />
            Percent
          </TabsTrigger>
          <TabsTrigger value="store-funded">
            <Store className="h-4 w-4 mr-2" />
            Store Funded
          </TabsTrigger>
        </TabsList>

        <TabsContent value="round-up" className="space-y-4">
          <div className="space-y-4">
            <Card className="border-primary/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Play className="h-5 w-5 text-primary" />
                  Round-Up Donation Demo
                </CardTitle>
                <CardDescription>
                  Round up your order total and donate the difference to a cause you care about.
                </CardDescription>
              </CardHeader>
            </Card>
            <RoundUpDemo />
          </div>
        </TabsContent>

        <TabsContent value="custom-amount" className="space-y-4">
          <div className="space-y-4">
            <Card className="border-primary/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Play className="h-5 w-5 text-primary" />
                  Custom Amount Donation Demo
                </CardTitle>
                <CardDescription>
                  Choose exactly how much you'd like to donate at checkout.
                </CardDescription>
              </CardHeader>
            </Card>
            <CustomAmountDemo />
          </div>
        </TabsContent>

        <TabsContent value="percent" className="space-y-4">
          <div className="space-y-4">
            <Card className="border-primary/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Play className="h-5 w-5 text-primary" />
                  Percentage-Based Donation Demo
                </CardTitle>
                <CardDescription>
                  Add a donation based on a percentage of your order total.
                </CardDescription>
              </CardHeader>
            </Card>
            <PercentDemo />
          </div>
        </TabsContent>

        <TabsContent value="store-funded" className="space-y-4">
          <div className="space-y-4">
            <Card className="border-primary/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Play className="h-5 w-5 text-primary" />
                  Store-Funded Campaign Demo
                </CardTitle>
                <CardDescription>
                  See how merchants automatically donate a percentage of sales to charity.
                </CardDescription>
              </CardHeader>
            </Card>
            <StoreFundedDemo />
          </div>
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
