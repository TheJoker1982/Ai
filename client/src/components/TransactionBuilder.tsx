import { useState } from "react";
import { Plus, Minus, Send, Calculator } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";

interface TransactionInput {
  id: string;
  address: string;
  amount: string;
  txid: string;
  vout: number;
}

interface TransactionOutput {
  id: string;
  address: string;
  amount: string;
}

export function TransactionBuilder() {
  const [inputs, setInputs] = useState<TransactionInput[]>([
    { id: "1", address: "", amount: "", txid: "", vout: 0 }
  ]);
  const [outputs, setOutputs] = useState<TransactionOutput[]>([
    { id: "1", address: "", amount: "" }
  ]);
  const [feeRate, setFeeRate] = useState("10");
  const { toast } = useToast();

  const addInput = () => {
    setInputs([...inputs, {
      id: Date.now().toString(),
      address: "",
      amount: "",
      txid: "",
      vout: 0
    }]);
  };

  const removeInput = (id: string) => {
    if (inputs.length > 1) {
      setInputs(inputs.filter(input => input.id !== id));
    }
  };

  const updateInput = (id: string, field: keyof TransactionInput, value: string | number) => {
    setInputs(inputs.map(input => 
      input.id === id ? { ...input, [field]: value } : input
    ));
  };

  const addOutput = () => {
    setOutputs([...outputs, {
      id: Date.now().toString(),
      address: "",
      amount: ""
    }]);
  };

  const removeOutput = (id: string) => {
    if (outputs.length > 1) {
      setOutputs(outputs.filter(output => output.id !== id));
    }
  };

  const updateOutput = (id: string, field: keyof TransactionOutput, value: string) => {
    setOutputs(outputs.map(output => 
      output.id === id ? { ...output, [field]: value } : output
    ));
  };

  const calculateTotals = () => {
    const totalInputs = inputs.reduce((sum, input) => 
      sum + (parseFloat(input.amount) || 0), 0
    );
    const totalOutputs = outputs.reduce((sum, output) => 
      sum + (parseFloat(output.amount) || 0), 0
    );
    const estimatedFee = 0.00002000; // Mock fee calculation
    
    return { totalInputs, totalOutputs, estimatedFee };
  };

  const buildTransaction = () => {
    const { totalInputs, totalOutputs, estimatedFee } = calculateTotals();
    
    if (totalInputs === 0) {
      toast({
        title: "Invalid Transaction",
        description: "Please add valid inputs with amounts.",
        variant: "destructive",
      });
      return;
    }

    if (totalOutputs + estimatedFee > totalInputs) {
      toast({
        title: "Insufficient Funds",
        description: "Total outputs plus fee exceed inputs.",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Transaction Built",
      description: "Raw transaction created successfully (simulated).",
    });
    console.log("Transaction built:", { inputs, outputs, feeRate });
  };

  const { totalInputs, totalOutputs, estimatedFee } = calculateTotals();

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Send className="h-5 w-5" />
            Transaction Builder
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Inputs Section */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <Label className="text-base font-semibold">Transaction Inputs</Label>
              <Button onClick={addInput} size="sm" variant="outline" data-testid="button-add-input">
                <Plus className="h-4 w-4 mr-1" />
                Add Input
              </Button>
            </div>
            
            {inputs.map((input, index) => (
              <Card key={input.id} className="p-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <Label className="text-sm font-medium">Input {index + 1}</Label>
                    <Button
                      onClick={() => removeInput(input.id)}
                      size="sm"
                      variant="ghost"
                      disabled={inputs.length === 1}
                      data-testid={`button-remove-input-${index}`}
                    >
                      <Minus className="h-4 w-4" />
                    </Button>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="space-y-2">
                      <Label>Previous TX ID</Label>
                      <Input
                        value={input.txid}
                        onChange={(e) => updateInput(input.id, "txid", e.target.value)}
                        placeholder="Previous transaction hash"
                        className="font-mono text-xs"
                        data-testid={`input-txid-${index}`}
                      />
                    </div>
                    
                    <div className="grid grid-cols-2 gap-2">
                      <div className="space-y-2">
                        <Label>Output Index</Label>
                        <Input
                          type="number"
                          value={input.vout}
                          onChange={(e) => updateInput(input.id, "vout", parseInt(e.target.value) || 0)}
                          placeholder="0"
                          min="0"
                          data-testid={`input-vout-${index}`}
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label>Amount (BTC)</Label>
                        <Input
                          value={input.amount}
                          onChange={(e) => updateInput(input.id, "amount", e.target.value)}
                          placeholder="0.00000000"
                          className="font-mono"
                          data-testid={`input-amount-${index}`}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          <Separator />

          {/* Outputs Section */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <Label className="text-base font-semibold">Transaction Outputs</Label>
              <Button onClick={addOutput} size="sm" variant="outline" data-testid="button-add-output">
                <Plus className="h-4 w-4 mr-1" />
                Add Output
              </Button>
            </div>
            
            {outputs.map((output, index) => (
              <Card key={output.id} className="p-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <Label className="text-sm font-medium">Output {index + 1}</Label>
                    <Button
                      onClick={() => removeOutput(output.id)}
                      size="sm"
                      variant="ghost"
                      disabled={outputs.length === 1}
                      data-testid={`button-remove-output-${index}`}
                    >
                      <Minus className="h-4 w-4" />
                    </Button>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    <div className="md:col-span-2 space-y-2">
                      <Label>Recipient Address</Label>
                      <Input
                        value={output.address}
                        onChange={(e) => updateOutput(output.id, "address", e.target.value)}
                        placeholder="Bitcoin address"
                        className="font-mono text-sm"
                        data-testid={`output-address-${index}`}
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label>Amount (BTC)</Label>
                      <Input
                        value={output.amount}
                        onChange={(e) => updateOutput(output.id, "amount", e.target.value)}
                        placeholder="0.00000000"
                        className="font-mono"
                        data-testid={`output-amount-${index}`}
                      />
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          <Separator />

          {/* Fee and Summary */}
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Fee Rate (sat/vB)</Label>
                <Input
                  value={feeRate}
                  onChange={(e) => setFeeRate(e.target.value)}
                  placeholder="10"
                  data-testid="input-fee-rate"
                />
              </div>
              
              <div className="space-y-2">
                <Label>Transaction Summary</Label>
                <div className="space-y-1 text-sm">
                  <div className="flex justify-between">
                    <span>Total Inputs:</span>
                    <Badge variant="outline" className="font-mono">{totalInputs.toFixed(8)} BTC</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span>Total Outputs:</span>
                    <Badge variant="outline" className="font-mono">{totalOutputs.toFixed(8)} BTC</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span>Estimated Fee:</span>
                    <Badge variant="outline" className="font-mono">{estimatedFee.toFixed(8)} BTC</Badge>
                  </div>
                  <div className="flex justify-between pt-1 border-t">
                    <span className="font-medium">Change:</span>
                    <Badge variant={totalInputs - totalOutputs - estimatedFee >= 0 ? "default" : "destructive"} className="font-mono">
                      {(totalInputs - totalOutputs - estimatedFee).toFixed(8)} BTC
                    </Badge>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="flex gap-2">
              <Button onClick={buildTransaction} className="flex-1" data-testid="button-build-transaction">
                <Calculator className="h-4 w-4 mr-2" />
                Build Transaction
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
