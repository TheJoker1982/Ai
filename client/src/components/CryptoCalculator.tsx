import { useState } from "react";
import { Calculator, Hash, Key as KeyIcon, Coins } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

export function CryptoCalculator() {
  const [hashInput, setHashInput] = useState("");
  const [hashResult, setHashResult] = useState("");
  const [btcAmount, setBtcAmount] = useState("");
  const [satoshiAmount, setSatoshiAmount] = useState("");
  const [privateKey, setPrivateKey] = useState("");
  const [publicKey, setPublicKey] = useState("");
  const { toast } = useToast();

  const calculateHash = (type: 'sha256' | 'ripemd160' | 'hash160') => {
    if (!hashInput.trim()) {
      toast({
        title: "Input Required",
        description: "Please enter text to hash.",
        variant: "destructive",
      });
      return;
    }

    // Simulate hash calculation - in real app would use crypto libraries
    const mockHashes = {
      sha256: `${hashInput}_sha256_${Math.random().toString(36).substr(2, 9)}`,
      ripemd160: `${hashInput}_ripemd160_${Math.random().toString(36).substr(2, 9)}`,
      hash160: `${hashInput}_hash160_${Math.random().toString(36).substr(2, 9)}`,
    };
    
    setHashResult(mockHashes[type]);
    console.log(`${type} hash calculated for:`, hashInput);
  };

  const convertBtcToSatoshi = () => {
    const btc = parseFloat(btcAmount) || 0;
    const satoshi = btc * 100000000;
    setSatoshiAmount(satoshi.toString());
  };

  const convertSatoshiToBtc = () => {
    const satoshi = parseFloat(satoshiAmount) || 0;
    const btc = satoshi / 100000000;
    setBtcAmount(btc.toFixed(8));
  };

  const generateKeyPair = () => {
    // Simulate key generation - in real app would use secp256k1
    const mockPrivateKey = `${Math.random().toString(36).substr(2, 64)}`;
    const mockPublicKey = `04${Math.random().toString(36).substr(2, 64)}${Math.random().toString(36).substr(2, 64)}`;
    
    setPrivateKey(mockPrivateKey);
    setPublicKey(mockPublicKey);
    
    toast({
      title: "Key Pair Generated",
      description: "New Bitcoin key pair created (simulated).",
    });
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calculator className="h-5 w-5" />
            Crypto Calculator
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="hash" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="hash">Hash Functions</TabsTrigger>
              <TabsTrigger value="conversion">Unit Conversion</TabsTrigger>
              <TabsTrigger value="keys">Key Generation</TabsTrigger>
            </TabsList>
            
            <TabsContent value="hash" className="space-y-4">
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>Input Text</Label>
                  <Textarea
                    value={hashInput}
                    onChange={(e) => setHashInput(e.target.value)}
                    placeholder="Enter text to hash..."
                    className="font-mono"
                    data-testid="input-hash-text"
                  />
                </div>
                
                <div className="flex gap-2 flex-wrap">
                  <Button
                    onClick={() => calculateHash('sha256')}
                    variant="outline"
                    data-testid="button-sha256"
                  >
                    <Hash className="h-4 w-4 mr-2" />
                    SHA256
                  </Button>
                  <Button
                    onClick={() => calculateHash('ripemd160')}
                    variant="outline"
                    data-testid="button-ripemd160"
                  >
                    <Hash className="h-4 w-4 mr-2" />
                    RIPEMD160
                  </Button>
                  <Button
                    onClick={() => calculateHash('hash160')}
                    variant="outline"
                    data-testid="button-hash160"
                  >
                    <Hash className="h-4 w-4 mr-2" />
                    Hash160
                  </Button>
                </div>
                
                {hashResult && (
                  <div className="space-y-2">
                    <Label>Hash Result</Label>
                    <Textarea
                      value={hashResult}
                      readOnly
                      className="font-mono text-sm"
                      data-testid="output-hash-result"
                    />
                  </div>
                )}
              </div>
            </TabsContent>
            
            <TabsContent value="conversion" className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <CardContent className="p-4 space-y-4">
                    <h4 className="font-semibold">BTC to Satoshi</h4>
                    <div className="space-y-2">
                      <Label>Bitcoin Amount</Label>
                      <Input
                        value={btcAmount}
                        onChange={(e) => setBtcAmount(e.target.value)}
                        placeholder="0.00000000"
                        className="font-mono"
                        data-testid="input-btc-amount"
                      />
                    </div>
                    <Button
                      onClick={convertBtcToSatoshi}
                      className="w-full"
                      data-testid="button-btc-to-satoshi"
                    >
                      <Coins className="h-4 w-4 mr-2" />
                      Convert to Satoshi
                    </Button>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardContent className="p-4 space-y-4">
                    <h4 className="font-semibold">Satoshi to BTC</h4>
                    <div className="space-y-2">
                      <Label>Satoshi Amount</Label>
                      <Input
                        value={satoshiAmount}
                        onChange={(e) => setSatoshiAmount(e.target.value)}
                        placeholder="0"
                        className="font-mono"
                        data-testid="input-satoshi-amount"
                      />
                    </div>
                    <Button
                      onClick={convertSatoshiToBtc}
                      className="w-full"
                      data-testid="button-satoshi-to-btc"
                    >
                      <Coins className="h-4 w-4 mr-2" />
                      Convert to BTC
                    </Button>
                  </CardContent>
                </Card>
              </div>
              
              <Card>
                <CardContent className="p-4">
                  <div className="text-center">
                    <p className="text-lg font-mono">
                      1 BTC = 100,000,000 Satoshi
                    </p>
                    <p className="text-sm text-muted-foreground mt-2">
                      Satoshi is the smallest unit of Bitcoin
                    </p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="keys" className="space-y-4">
              <div className="space-y-4">
                <div className="text-center">
                  <Button
                    onClick={generateKeyPair}
                    size="lg"
                    data-testid="button-generate-keypair"
                  >
                    <KeyIcon className="h-4 w-4 mr-2" />
                    Generate New Key Pair
                  </Button>
                  <p className="text-sm text-muted-foreground mt-2">
                    Generate a new Bitcoin private/public key pair
                  </p>
                </div>
                
                {privateKey && (
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label>Private Key (Keep Secret!)</Label>
                      <Textarea
                        value={privateKey}
                        readOnly
                        className="font-mono text-sm bg-destructive/10 border-destructive/20"
                        data-testid="output-private-key"
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label>Public Key</Label>
                      <Textarea
                        value={publicKey}
                        readOnly
                        className="font-mono text-sm"
                        data-testid="output-public-key"
                      />
                    </div>
                    
                    <div className="p-3 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-lg">
                      <p className="text-sm text-amber-800 dark:text-amber-200">
                        ⚠️ Warning: Never share your private key! This is for educational purposes only.
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}
