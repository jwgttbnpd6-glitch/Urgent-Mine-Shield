import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { CyberButton } from "./CyberButton";
import { useTransfer } from "@/hooks/use-wallet";
import { useToast } from "@/hooks/use-toast";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Loader2, Send } from "lucide-react";

export function TransferModal() {
  const [open, setOpen] = useState(false);
  const [address, setAddress] = useState("");
  const [amount, setAmount] = useState("");
  
  const { mutate: transfer, isPending } = useTransfer();
  const { toast } = useToast();

  const handleTransfer = (e: React.FormEvent) => {
    e.preventDefault();
    transfer({ recipientAddress: address, amount }, {
      onSuccess: (data) => {
        toast({
          title: "TRANSFER COMPLETE",
          description: `Sent ${data.amount} coins to ${data.recipientAddress?.substring(0, 8)}...`,
          className: "bg-black border-primary text-primary font-mono"
        });
        setOpen(false);
        setAddress("");
        setAmount("");
      },
      onError: (err) => {
        toast({
          title: "TRANSACTION FAILED",
          description: err.message,
          variant: "destructive",
          className: "bg-black border-red-500 text-red-500 font-mono"
        });
      }
    });
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <CyberButton variant="outline" className="w-full">
          <Send className="w-4 h-4 mr-2" />
          Transfer Funds
        </CyberButton>
      </DialogTrigger>
      <DialogContent className="bg-black border border-primary text-primary font-mono max-w-md">
        <DialogHeader>
          <DialogTitle className="text-xl font-display uppercase tracking-widest text-glow">Initiate Transfer</DialogTitle>
        </DialogHeader>
        
        <form onSubmit={handleTransfer} className="space-y-6 mt-4">
          <div className="space-y-2">
            <Label htmlFor="address" className="text-primary/70 uppercase text-xs">Recipient Address</Label>
            <Input
              id="address"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="0x..."
              className="bg-primary/5 border-primary/30 text-primary placeholder:text-primary/20 focus:border-primary focus:ring-1 focus:ring-primary"
              required
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="amount" className="text-primary/70 uppercase text-xs">Amount</Label>
            <Input
              id="amount"
              type="number"
              step="0.00000001"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.00000000"
              className="bg-primary/5 border-primary/30 text-primary placeholder:text-primary/20 focus:border-primary focus:ring-1 focus:ring-primary"
              required
            />
          </div>

          <div className="pt-4">
            <CyberButton 
              type="submit" 
              className="w-full" 
              isLoading={isPending}
            >
              {isPending ? "Signing Transaction..." : "Confirm Transfer"}
            </CyberButton>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
