import { useState } from "react";
import DashboardSidebar from "@/components/DashboardSidebar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { HeadphonesIcon, MessageCircle, Mail, Phone, Plus, Clock, CheckCircle } from "lucide-react";
import { toast } from "sonner";

const Support = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [ticketDialogOpen, setTicketDialogOpen] = useState(false);
  const [emailDialogOpen, setEmailDialogOpen] = useState(false);
  const [ticketData, setTicketData] = useState({
    subject: "",
    priority: "",
    message: ""
  });
  const [emailData, setEmailData] = useState({
    subject: "",
    message: "",
    name: "",
    email: ""
  });

  const handleCreateTicket = () => {
    if (!ticketData.subject || !ticketData.priority || !ticketData.message) {
      toast.error("Please fill all required fields");
      return;
    }
    toast.success("Support ticket created successfully! We'll respond within 24 hours.");
    setTicketDialogOpen(false);
    setTicketData({ subject: "", priority: "", message: "" });
  };

  const handleSendEmail = () => {
    if (!emailData.subject || !emailData.message || !emailData.name || !emailData.email) {
      toast.error("Please fill all required fields");
      return;
    }
    toast.success("Email sent successfully! We'll respond within 24 hours.");
    setEmailDialogOpen(false);
    setEmailData({ subject: "", message: "", name: "", email: "" });
  };

  return (
    <div className="min-h-screen bg-background">
      <DashboardSidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />
      
      <div className="lg:ml-20 transition-all duration-300">
        <div className="p-6 lg:p-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">
              24/7 <span className="text-gradient">Support</span>
            </h1>
            <p className="text-muted-foreground">Get help from our expert support team</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            <Card className="card-gradient border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MessageCircle className="w-5 h-5 text-primary" />
                  Create Support Ticket
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">Create a ticket for technical issues or account problems</p>
                <Dialog open={ticketDialogOpen} onOpenChange={setTicketDialogOpen}>
                  <DialogTrigger asChild>
                    <Button variant="hero" className="w-full">
                      <Plus className="w-4 h-4 mr-2" />
                      Create Ticket
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-md">
                    <DialogHeader>
                      <DialogTitle>Create Support Ticket</DialogTitle>
                    </DialogHeader>
                    <div className="space-y-4">
                      <div>
                        <Label>Subject</Label>
                        <Input
                          value={ticketData.subject}
                          onChange={(e) => setTicketData({...ticketData, subject: e.target.value})}
                          placeholder="Brief description of your issue"
                        />
                      </div>
                      <div>
                        <Label>Priority</Label>
                        <Select value={ticketData.priority} onValueChange={(value) => setTicketData({...ticketData, priority: value})}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select priority" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="low">Low</SelectItem>
                            <SelectItem value="medium">Medium</SelectItem>
                            <SelectItem value="high">High</SelectItem>
                            <SelectItem value="urgent">Urgent</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label>Message</Label>
                        <Textarea
                          value={ticketData.message}
                          onChange={(e) => setTicketData({...ticketData, message: e.target.value})}
                          placeholder="Describe your issue in detail..."
                          rows={4}
                        />
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" className="flex-1" onClick={() => setTicketDialogOpen(false)}>
                          Cancel
                        </Button>
                        <Button variant="hero" className="flex-1" onClick={handleCreateTicket}>
                          Create Ticket
                        </Button>
                      </div>
                    </div>
                  </DialogContent>
                </Dialog>
              </CardContent>
            </Card>

            <Card className="card-gradient border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Mail className="w-5 h-5 text-accent" />
                  Email Support
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">Send us a detailed message via email</p>
                <Dialog open={emailDialogOpen} onOpenChange={setEmailDialogOpen}>
                  <DialogTrigger asChild>
                    <Button variant="outline" className="w-full">Send Email</Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-md">
                    <DialogHeader>
                      <DialogTitle>Send Email Support</DialogTitle>
                    </DialogHeader>
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <Label>Name</Label>
                          <Input
                            value={emailData.name}
                            onChange={(e) => setEmailData({...emailData, name: e.target.value})}
                            placeholder="Your name"
                          />
                        </div>
                        <div>
                          <Label>Email</Label>
                          <Input
                            type="email"
                            value={emailData.email}
                            onChange={(e) => setEmailData({...emailData, email: e.target.value})}
                            placeholder="your@email.com"
                          />
                        </div>
                      </div>
                      <div>
                        <Label>Subject</Label>
                        <Input
                          value={emailData.subject}
                          onChange={(e) => setEmailData({...emailData, subject: e.target.value})}
                          placeholder="Email subject"
                        />
                      </div>
                      <div>
                        <Label>Message</Label>
                        <Textarea
                          value={emailData.message}
                          onChange={(e) => setEmailData({...emailData, message: e.target.value})}
                          placeholder="Your message..."
                          rows={4}
                        />
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" className="flex-1" onClick={() => setEmailDialogOpen(false)}>
                          Cancel
                        </Button>
                        <Button variant="hero" className="flex-1" onClick={handleSendEmail}>
                          Send Email
                        </Button>
                      </div>
                    </div>
                  </DialogContent>
                </Dialog>
              </CardContent>
            </Card>

            <Card className="card-gradient border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Phone className="w-5 h-5 text-success" />
                  Phone Support
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">Call us directly for urgent matters</p>
                <div className="space-y-2 text-center">
                  <div className="font-semibold">+1 (555) 123-BITS</div>
                  <div className="text-sm text-muted-foreground">Available 24/7</div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Support Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <Card className="card-gradient border-border/50 text-center">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Clock className="w-6 h-6 text-primary" />
                </div>
                <div className="text-2xl font-bold text-primary mb-1">&lt; 1 Hour</div>
                <div className="text-sm text-muted-foreground">Average Response Time</div>
              </CardContent>
            </Card>

            <Card className="card-gradient border-border/50 text-center">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-3">
                  <CheckCircle className="w-6 h-6 text-success" />
                </div>
                <div className="text-2xl font-bold text-success mb-1">98%</div>
                <div className="text-sm text-muted-foreground">Satisfaction Rate</div>
              </CardContent>
            </Card>

            <Card className="card-gradient border-border/50 text-center">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-3">
                  <HeadphonesIcon className="w-6 h-6 text-accent" />
                </div>
                <div className="text-2xl font-bold text-accent mb-1">24/7</div>
                <div className="text-sm text-muted-foreground">Support Available</div>
              </CardContent>
            </Card>
          </div>

          {/* FAQ Quick Links */}
          <Card className="card-gradient border-border/50">
            <CardHeader>
              <CardTitle>Common Questions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-3">
                  <h4 className="font-semibold">Investment Questions</h4>
                  <div className="space-y-2 text-sm text-muted-foreground">
                    <div>• How to track my profits?</div>
                    <div>• Minimum investment amounts</div>
                    <div>• Withdrawal procedures</div>
                  </div>
                </div>
                <div className="space-y-3">
                  <h4 className="font-semibold">Account Issues</h4>
                  <div className="space-y-2 text-sm text-muted-foreground">
                    <div>• Password recovery</div>
                    <div>• Account verification</div>
                    <div>• Security settings</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Support;