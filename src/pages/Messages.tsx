import { DashboardLayout } from "@/components/medical/DashboardLayout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { MessageSquare, Send, Search, Clock, User, Paperclip } from "lucide-react"
import { useState } from "react"

const conversations = [
  {
    id: "1",
    recipient: "Dr. Sarah Johnson",
    department: "Cardiology",
    lastMessage: "Patient's echo results are ready for review",
    timestamp: "2 min ago",
    unread: true,
    priority: "high"
  },
  {
    id: "2",
    recipient: "Nurse Manager",
    department: "ICU",
    lastMessage: "Staffing update for night shift",
    timestamp: "15 min ago",
    unread: true,
    priority: "normal"
  },
  {
    id: "3",
    recipient: "Dr. Mike Chen",
    department: "Emergency",
    lastMessage: "Thanks for the consultation on the trauma case",
    timestamp: "1 hour ago",
    unread: false,
    priority: "normal"
  },
  {
    id: "4",
    recipient: "Lab Tech",
    department: "Laboratory",
    lastMessage: "Critical lab value for patient in room 204",
    timestamp: "3 hours ago",
    unread: false,
    priority: "urgent"
  }
]

const messages = [
  {
    id: "1",
    sender: "Dr. Sarah Johnson",
    content: "The echocardiogram for John Doe shows mild mitral regurgitation. Echo images attached for your review.",
    timestamp: "2:45 PM",
    isOwn: false,
    hasAttachment: true
  },
  {
    id: "2",
    sender: "You",
    content: "Thank you. I'll review the images and discuss treatment options with the patient.",
    timestamp: "2:47 PM",
    isOwn: true,
    hasAttachment: false
  },
  {
    id: "3",
    sender: "Dr. Sarah Johnson",
    content: "Sounds good. Let me know if you need any additional cardiology input.",
    timestamp: "2:48 PM",
    isOwn: false,
    hasAttachment: false
  }
]

export default function Messages() {
  const [selectedConversation, setSelectedConversation] = useState("1")
  const [newMessage, setNewMessage] = useState("")
  const [searchQuery, setSearchQuery] = useState("")

  const filteredConversations = conversations.filter(conv =>
    conv.recipient.toLowerCase().includes(searchQuery.toLowerCase()) ||
    conv.department.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <DashboardLayout>
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Messages</h1>
            <p className="text-muted-foreground">Secure messaging and team communication</p>
          </div>
          <Button className="gap-2">
            <MessageSquare className="h-4 w-4" />
            New Message
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[600px]">
          {/* Conversations List */}
          <Card className="h-full">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MessageSquare className="h-5 w-5" />
                Conversations
              </CardTitle>
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search conversations..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </CardHeader>
            <CardContent className="p-0 h-full overflow-y-auto">
              <div className="space-y-1">
                {filteredConversations.map((conversation) => (
                  <div
                    key={conversation.id}
                    onClick={() => setSelectedConversation(conversation.id)}
                    className={`p-4 cursor-pointer hover:bg-accent/50 transition-colors ${
                      selectedConversation === conversation.id ? 'bg-accent' : ''
                    }`}
                  >
                    <div className="flex items-start justify-between mb-1">
                      <div className="flex items-center gap-2">
                        <h4 className="font-semibold text-sm">{conversation.recipient}</h4>
                        {conversation.unread && (
                          <div className="w-2 h-2 bg-primary rounded-full"></div>
                        )}
                      </div>
                      <div className="flex items-center gap-1">
                        {conversation.priority === 'urgent' && (
                          <Badge variant="destructive" className="text-xs">Urgent</Badge>
                        )}
                        {conversation.priority === 'high' && (
                          <Badge variant="default" className="text-xs">High</Badge>
                        )}
                      </div>
                    </div>
                    <p className="text-xs text-muted-foreground mb-1">{conversation.department}</p>
                    <p className="text-sm text-muted-foreground truncate">{conversation.lastMessage}</p>
                    <div className="flex items-center gap-1 mt-2">
                      <Clock className="h-3 w-3 text-muted-foreground" />
                      <span className="text-xs text-muted-foreground">{conversation.timestamp}</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Message Thread */}
          <div className="lg:col-span-2 flex flex-col h-full">
            <Card className="flex-1 flex flex-col">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="h-5 w-5" />
                  Dr. Sarah Johnson - Cardiology
                </CardTitle>
              </CardHeader>
              <CardContent className="flex-1 flex flex-col">
                {/* Messages */}
                <div className="flex-1 overflow-y-auto space-y-4 mb-4">
                  {messages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex ${message.isOwn ? 'justify-end' : 'justify-start'}`}
                    >
                      <div
                        className={`max-w-[70%] p-3 rounded-lg ${
                          message.isOwn
                            ? 'bg-primary text-primary-foreground'
                            : 'bg-accent'
                        }`}
                      >
                        {!message.isOwn && (
                          <p className="text-xs text-muted-foreground mb-1">{message.sender}</p>
                        )}
                        <p className="text-sm">{message.content}</p>
                        {message.hasAttachment && (
                          <div className="flex items-center gap-2 mt-2 p-2 bg-accent/50 rounded">
                            <Paperclip className="h-3 w-3" />
                            <span className="text-xs">echocardiogram_results.pdf</span>
                          </div>
                        )}
                        <p className="text-xs opacity-70 mt-1">{message.timestamp}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Message Input */}
                <div className="border-t pt-4">
                  <div className="flex gap-2">
                    <Textarea
                      placeholder="Type your message..."
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                      className="flex-1 min-h-[80px]"
                    />
                    <div className="flex flex-col gap-2">
                      <Button variant="outline" size="sm">
                        <Paperclip className="h-4 w-4" />
                      </Button>
                      <Button className="gap-2">
                        <Send className="h-4 w-4" />
                        Send
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <MessageSquare className="h-4 w-4 text-primary" />
                <span className="text-sm font-medium">Unread Messages</span>
              </div>
              <p className="text-2xl font-bold mt-1">8</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-primary" />
                <span className="text-sm font-medium">Avg Response Time</span>
              </div>
              <p className="text-2xl font-bold mt-1">12 min</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <User className="h-4 w-4 text-primary" />
                <span className="text-sm font-medium">Active Conversations</span>
              </div>
              <p className="text-2xl font-bold mt-1">15</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <Badge className="h-4 w-4 text-primary" />
                <span className="text-sm font-medium">Priority Messages</span>
              </div>
              <p className="text-2xl font-bold mt-1">3</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  )
}