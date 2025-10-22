import { useState } from "react";
import { Play, ShoppingCart, Package, Store, DollarSign, Heart, Check } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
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

function CustomerFundedDemo() {
  const [selectedCause, setSelectedCause] = useState<number | null>(null);
  const [confirmed, setConfirmed] = useState(false);

  const handleSelectCause = () => {
    if (selectedCause !== null) {
      setConfirmed(true);
      setTimeout(() => setConfirmed(false), 3000);
    }
  };

  return (
    <div className="max-w-md mx-auto">
      <Card className="border-border">
        <CardContent className="pt-6 space-y-4">
          <div className="text-center space-y-2">
            <h3 className="text-2xl font-bold">YOU SHOP. SOMEONE SMILES.</h3>
            <p className="text-muted-foreground">
              Fandy connects your purchase with real impact.{" "}
              <button className="text-primary hover:underline font-medium">Select cause</button>
            </p>
          </div>

          <div className="grid gap-3">
            {causes.map((cause) => (
              <button
                key={cause.id}
                onClick={() => setSelectedCause(cause.id)}
                className={cn(
                  "relative border rounded-lg p-3 text-left transition-all hover:border-primary/50",
                  selectedCause === cause.id
                    ? "border-primary bg-primary/5 ring-2 ring-primary/20"
                    : "border-border bg-card"
                )}
              >
                <div className="flex gap-3 items-start">
                  <img
                    src={cause.image}
                    alt={cause.name}
                    className="w-16 h-16 rounded object-cover"
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-sm">{cause.name}</h4>
                    {cause.organizations && (
                      <p className="text-xs text-muted-foreground">
                        {cause.organizations} Organizations
                      </p>
                    )}
                    {cause.location && (
                      <p className="text-xs text-muted-foreground">{cause.location}</p>
                    )}
                    <p className="text-xs text-primary font-medium mt-1">
                      {cause.raised} raised
                    </p>
                  </div>
                  {selectedCause === cause.id && (
                    <Check className="h-5 w-5 text-primary flex-shrink-0" />
                  )}
                </div>
              </button>
            ))}
          </div>

          {selectedCause !== null && (
            <div className="space-y-2 animate-fade-in">
              <div className="text-sm">
                <p>You spent from <span className="font-semibold">$10.11</span> - Donation <span className="font-semibold text-primary">$5.00</span></p>
                <p className="text-muted-foreground">or</p>
                <p>You spent from <span className="font-semibold">$30.00</span> - Donation <span className="font-semibold text-primary">5.00%</span></p>
              </div>

              {confirmed && (
                <div className="text-center text-sm text-primary font-medium animate-fade-in">
                  The cause will be applied to your order! Thank you!
                </div>
              )}
            </div>
          )}

          <Button
            onClick={handleSelectCause}
            disabled={selectedCause === null}
            className="w-full"
            size="lg"
          >
            <Heart className="h-4 w-4 mr-2" />
            Select causes
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}

function StoreFundedDemo() {
  const [orderTotal] = useState(49.99);
  const donationPercentage = 2;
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
            <ShoppingCart className="h-4 w-4 mr-2" />
            Complete Purchase
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}

function ProductPageDemo() {
  const [addedDonation, setAddedDonation] = useState(false);

  return (
    <div className="max-w-md mx-auto">
      <Card className="border-border">
        <CardContent className="pt-6 space-y-4">
          <div className="border-b border-border pb-4">
            <h3 className="text-xl font-bold mb-2">Premium Eco Tote Bag</h3>
            <p className="text-2xl font-bold text-primary">$29.99</p>
          </div>

          <div className="bg-gradient-to-br from-primary/10 to-accent/10 border border-primary/20 rounded-lg p-4">
            <div className="flex items-start gap-3">
              <Heart className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
              <div className="space-y-2 flex-1">
                <h4 className="font-semibold">Add Impact to Your Purchase</h4>
                <p className="text-sm text-muted-foreground">
                  Add a $1 donation to support local environmental initiatives
                </p>
                <Button
                  onClick={() => setAddedDonation(!addedDonation)}
                  variant={addedDonation ? "default" : "outline"}
                  className="w-full"
                >
                  {addedDonation ? (
                    <>
                      <Check className="h-4 w-4 mr-2" />
                      Donation Added
                    </>
                  ) : (
                    "Add $1 Donation"
                  )}
                </Button>
              </div>
            </div>
          </div>

          <Button className="w-full" size="lg">
            <ShoppingCart className="h-4 w-4 mr-2" />
            Add to Cart
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}

function CartPageDemo() {
  const [donationAmount, setDonationAmount] = useState<number>(5);
  const [selectedCause, setSelectedCause] = useState<number>(1);

  const cartTotal = 85.97;
  const finalTotal = (cartTotal + donationAmount).toFixed(2);

  return (
    <div className="max-w-md mx-auto">
      <Card className="border-border">
        <CardContent className="pt-6 space-y-4">
          <h3 className="text-xl font-bold">Shopping Cart</h3>

          <div className="space-y-2 pb-4 border-b border-border">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Subtotal (3 items)</span>
              <span>${cartTotal}</span>
            </div>
          </div>

          <div className="bg-primary/5 border border-primary/20 rounded-lg p-4 space-y-3">
            <div className="flex items-center gap-2">
              <Heart className="h-5 w-5 text-primary" />
              <h4 className="font-semibold">Add a donation</h4>
            </div>

            <div className="grid grid-cols-4 gap-2">
              {[2, 5, 10, 20].map((amount) => (
                <button
                  key={amount}
                  onClick={() => setDonationAmount(amount)}
                  className={cn(
                    "py-2 rounded border text-sm font-medium transition-all",
                    donationAmount === amount
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-card hover:border-primary/50"
                  )}
                >
                  ${amount}
                </button>
              ))}
            </div>

            <div className="space-y-2">
              <p className="text-xs text-muted-foreground">Select a cause:</p>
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
          </div>

          <div className="space-y-2 pt-4 border-t border-border">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Cart Total</span>
              <span>${cartTotal}</span>
            </div>
            <div className="flex justify-between text-sm text-primary">
              <span className="font-medium">Donation</span>
              <span className="font-medium">+${donationAmount.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-lg font-bold pt-2">
              <span>Total</span>
              <span>${finalTotal}</span>
            </div>
          </div>

          <Button className="w-full" size="lg">
            Proceed to Checkout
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
          <div className="space-y-4">
            <Card className="border-primary/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Play className="h-5 w-5 text-primary" />
                  Customer-Funded Campaign Demo
                </CardTitle>
                <CardDescription>
                  Try selecting a cause and see how customers can add donations at checkout.
                </CardDescription>
              </CardHeader>
            </Card>
            <CustomerFundedDemo />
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

        <TabsContent value="product-page" className="space-y-4">
          <div className="space-y-4">
            <Card className="border-primary/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Play className="h-5 w-5 text-primary" />
                  Product Page Integration Demo
                </CardTitle>
                <CardDescription>
                  Try adding a donation directly from a product page.
                </CardDescription>
              </CardHeader>
            </Card>
            <ProductPageDemo />
          </div>
        </TabsContent>

        <TabsContent value="cart-page" className="space-y-4">
          <div className="space-y-4">
            <Card className="border-primary/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Play className="h-5 w-5 text-primary" />
                  Cart Page Integration Demo
                </CardTitle>
                <CardDescription>
                  Adjust donation amounts and select causes from the cart.
                </CardDescription>
              </CardHeader>
            </Card>
            <CartPageDemo />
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
