import { useState } from "react";
import { Search, Copy, ExternalLink, AlertCircle, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";

interface AddressInfo {
  address: string;
  balance: string;
  transactionCount: number;
  firstSeen: string;
  lastSeen: string;
  addressType: string;
  isValid: boolean;
}

export function AddressAnalyzer() {
  const [address, setAddress] = useState("");
  const [addressInfo, setAddressInfo] = useState<AddressInfo | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const { toast } = useToast();

  const analyzeAddress = async () => {
    if (!address.trim()) {
      toast({
        title: "Address Required",
        description: "Please enter a Bitcoin address to analyze.",
        variant: "destructive",
      });
      return;
    }

    setIsAnalyzing(true);
    
    // Simulate analysis - in real app this would validate and fetch from blockchain
    setTimeout(() => {
      const mockInfo: AddressInfo = {
        address: address,
        balance: "0.15842368",
        transactionCount: 127,
        firstSeen: "2021-03-15",
        lastSeen: "2024-09-25",
        addressType: address.startsWith('bc1') ? 'Bech32 (Native SegWit)' : 
                     address.startsWith('3') ? 'P2SH (SegWit Compatible)' : 'Legacy P2PKH',
        isValid: address.length >= 26 && address.length <= 62,
      };
      setAddressInfo(mockInfo);
      setIsAnalyzing(false);
    }, 1500);
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: "Copied",
      description: "Address copied to clipboard",
    });
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Search className="h-5 w-5" />
            Address Analysis
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-2">
            <Input
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Enter Bitcoin address (e.g., bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh)"
              className="font-mono"
              data-testid="input-bitcoin-address"
            />
            <Button
              onClick={analyzeAddress}
              disabled={isAnalyzing}
              data-testid="button-analyze-address"
            >
              {isAnalyzing ? "Analyzing..." : "Analyze"}
            </Button>
          </div>

          {addressInfo && (
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-card border rounded-lg">
                <div className="flex items-center gap-2">
                  {addressInfo.isValid ? (
                    <CheckCircle className="h-5 w-5 text-green-500" />
                  ) : (
                    <AlertCircle className="h-5 w-5 text-red-500" />
                  )}
                  <span className="font-medium">
                    {addressInfo.isValid ? "Valid Address" : "Invalid Address"}
                  </span>
                </div>
                <Badge variant="secondary">{addressInfo.addressType}</Badge>
              </div>

              <Tabs defaultValue="overview" className="w-full">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="overview">Overview</TabsTrigger>
                  <TabsTrigger value="transactions">Transactions</TabsTrigger>
                  <TabsTrigger value="technical">Technical</TabsTrigger>
                </TabsList>
                
                <TabsContent value="overview" className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Card>
                      <CardContent className="p-4">
                        <div className="text-sm text-muted-foreground">Balance</div>
                        <div className="text-2xl font-mono font-bold text-primary">
                          {addressInfo.balance} BTC
                        </div>
                      </CardContent>
                    </Card>
                    <Card>
                      <CardContent className="p-4">
                        <div className="text-sm text-muted-foreground">Transactions</div>
                        <div className="text-2xl font-bold">
                          {addressInfo.transactionCount.toLocaleString()}
                        </div>
                      </CardContent>
                    </Card>
                    <Card>
                      <CardContent className="p-4">
                        <div className="text-sm text-muted-foreground">First Seen</div>
                        <div className="font-mono">{addressInfo.firstSeen}</div>
                      </CardContent>
                    </Card>
                    <Card>
                      <CardContent className="p-4">
                        <div className="text-sm text-muted-foreground">Last Activity</div>
                        <div className="font-mono">{addressInfo.lastSeen}</div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>
                
                <TabsContent value="transactions" className="space-y-4">
                  <Card>
                    <CardContent className="p-4">
                      <div className="text-sm text-muted-foreground mb-2">Recent Transactions</div>
                      <div className="space-y-2">
                        {[1, 2, 3].map((i) => (
                          <div key={i} className="flex items-center justify-between p-2 bg-muted rounded">
                            <div className="font-mono text-sm truncate flex-1">
                              {`tx_${i}_mock_hash_${Math.random().toString(36).substr(2, 16)}`}
                            </div>
                            <div className="flex items-center gap-2">
                              <Badge variant={i % 2 === 0 ? "default" : "secondary"}>
                                {i % 2 === 0 ? "Received" : "Sent"}
                              </Badge>
                              <Button size="icon" variant="ghost" className="h-6 w-6">
                                <ExternalLink className="h-3 w-3" />
                              </Button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
                
                <TabsContent value="technical" className="space-y-4">
                  <Card>
                    <CardContent className="p-4 space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">Address</span>
                        <div className="flex items-center gap-2">
                          <code className="text-xs bg-muted px-2 py-1 rounded font-mono truncate max-w-[200px]">
                            {addressInfo.address}
                          </code>
                          <Button
                            size="icon"
                            variant="ghost"
                            className="h-6 w-6"
                            onClick={() => copyToClipboard(addressInfo.address)}
                            data-testid="button-copy-address"
                          >
                            <Copy className="h-3 w-3" />
                          </Button>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">Address Type</span>
                        <Badge variant="outline">{addressInfo.addressType}</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">Script Type</span>
                        <code className="text-xs bg-muted px-2 py-1 rounded">
                          {addressInfo.addressType.includes('Bech32') ? 'P2WPKH' : 
                           addressInfo.addressType.includes('P2SH') ? 'P2SH' : 'P2PKH'}
                        </code>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
