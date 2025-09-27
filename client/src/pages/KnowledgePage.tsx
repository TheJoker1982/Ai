import { FileText, BookOpen, Code, Database } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function KnowledgePage() {
  const knowledgeAreas = [
    {
      title: "Bitcoin Whitepaper",
      description: "The original 9-page Bitcoin whitepaper by Satoshi Nakamoto with detailed analysis.",
      topics: ["Peer-to-Peer Electronic Cash", "Digital Signatures", "Proof-of-Work", "Network Security"],
      icon: FileText,
    },
    {
      title: "Core Implementation",
      description: "Deep dive into Bitcoin Core codebase, consensus rules, and protocol specifications.",
      topics: ["Consensus Rules", "Transaction Validation", "Block Processing", "Network Protocol"],
      icon: Code,
    },
    {
      title: "Cryptographic Primitives",
      description: "Mathematical foundations and cryptographic operations used in Bitcoin.",
      topics: ["ECDSA", "SHA-256", "RIPEMD-160", "Merkle Trees"],
      icon: Database,
    },
    {
      title: "Advanced Concepts",
      description: "Complex Bitcoin concepts including multi-signature, time locks, and scripting.",
      topics: ["Multi-Signature", "Time Locks", "Script Operations", "SegWit"],
      icon: BookOpen,
    },
  ];

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Bitcoin Knowledge Base</h1>
        <p className="text-muted-foreground mt-2">
          Comprehensive Bitcoin and cryptocurrency knowledge powered by deep technical understanding.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {knowledgeAreas.map((area) => {
          const Icon = area.icon;
          return (
            <Card key={area.title} className="hover-elevate cursor-pointer" data-testid={`knowledge-card-${area.title.toLowerCase().replace(/\s+/g, '-')}`}>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Icon className="h-5 w-5 text-primary" />
                  {area.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  {area.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {area.topics.map((topic) => (
                    <Badge key={topic} variant="secondary" className="text-xs">
                      {topic}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>AI-Powered Knowledge Access</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-muted-foreground">
            The AI assistant has deep access to Bitcoin's technical documentation, including:
          </p>
          <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
            <li>Complete Bitcoin whitepaper analysis with mathematical proofs</li>
            <li>Bitcoin Core implementation details and consensus mechanisms</li>
            <li>Cryptographic algorithms and their applications in Bitcoin</li>
            <li>Transaction structures, scripting language, and validation rules</li>
            <li>Network protocol specifications and peer-to-peer communication</li>
            <li>Historical context and evolution of Bitcoin improvements</li>
          </ul>
          <div className="p-4 bg-primary/10 border border-primary/20 rounded-lg">
            <p className="text-sm font-medium">
              💡 Ask the AI assistant any technical Bitcoin question to access this knowledge base instantly!
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
