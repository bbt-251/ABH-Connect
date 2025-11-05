"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Upload, Building2, Shield, Settings, Package, Crown, Check, Calendar, Briefcase, Star } from "lucide-react"

interface PackageOption {
  id: string
  name: string
  cost: number
  jobPostCount: number
  featuresInTrending: boolean
  associateExpiration: boolean
  expirationDays?: number
  features: string[]
  popular?: boolean
}

interface SubscriptionHistory {
  id: string
  packageName: string
  action: "Subscribe" | "Upgrade" | "Downgrade" | "Cancel"
  date: string
  amount: number
  status: "Active" | "Expired" | "Cancelled"
  duration: string
}

export default function CompanyProfilePage() {
  const [activeTab, setActiveTab] = useState("company-info")
  const [currentPackage, setCurrentPackage] = useState("PKG002") // Professional Plan
  const [showUpgradeModal, setShowUpgradeModal] = useState(false)
  const [selectedPackage, setSelectedPackage] = useState<PackageOption | null>(null)
  const [formData, setFormData] = useState({
    companyName: "",
    companyType: "",
    companySize: "",
    country: "",
    cityLocation: "",
    businessEmail: "",
    phoneNumber: "",
    website: "",
    tinNumber: "",
    businessLicense: null,
    companyLogo: null,
  })

  const packages: PackageOption[] = [
    {
      id: "PKG001",
      name: "Basic Plan",
      cost: 29.99,
      jobPostCount: 5,
      featuresInTrending: false,
      associateExpiration: true,
      expirationDays: 30,
      features: ["5 Job Posts per month", "Basic applicant filtering", "Email support", "30-day job expiration"],
    },
    {
      id: "PKG002",
      name: "Professional Plan",
      cost: 79.99,
      jobPostCount: 15,
      featuresInTrending: true,
      associateExpiration: true,
      expirationDays: 60,
      features: [
        "15 Job Posts per month",
        "Featured in trending jobs",
        "Advanced applicant filtering",
        "Priority support",
        "60-day job expiration",
        "Analytics dashboard",
      ],
      popular: true,
    },
    {
      id: "PKG003",
      name: "Enterprise Plan",
      cost: 199.99,
      jobPostCount: 50,
      featuresInTrending: true,
      associateExpiration: false,
      features: [
        "50 Job Posts per month",
        "Featured in trending jobs",
        "Advanced applicant filtering",
        "Dedicated account manager",
        "No job expiration",
        "Full analytics suite",
        "Custom branding",
        "API access",
      ],
    },
    {
      id: "PKG005",
      name: "Premium Plan",
      cost: 149.99,
      jobPostCount: 30,
      featuresInTrending: true,
      associateExpiration: true,
      expirationDays: 90,
      features: [
        "30 Job Posts per month",
        "Featured in trending jobs",
        "Advanced applicant filtering",
        "Priority support",
        "90-day job expiration",
        "Advanced analytics",
        "Bulk actions",
      ],
    },
  ]

  const subscriptionHistory: SubscriptionHistory[] = [
    {
      id: "SUB001",
      packageName: "Professional Plan",
      action: "Subscribe",
      date: "2024-01-15",
      amount: 79.99,
      status: "Active",
      duration: "Monthly",
    },
    {
      id: "SUB002",
      packageName: "Basic Plan",
      action: "Upgrade",
      date: "2023-12-01",
      amount: 29.99,
      status: "Expired",
      duration: "Monthly",
    },
    {
      id: "SUB003",
      packageName: "Basic Plan",
      action: "Subscribe",
      date: "2023-10-15",
      amount: 29.99,
      status: "Expired",
      duration: "Monthly",
    },
    {
      id: "SUB004",
      packageName: "Premium Plan",
      action: "Downgrade",
      date: "2023-11-20",
      amount: 149.99,
      status: "Cancelled",
      duration: "Monthly",
    },
  ]

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleFileUpload = (field: string, file: File | null) => {
    setFormData((prev) => ({ ...prev, [field]: file }))
  }

  const calculateProgress = () => {
    const fields = Object.values(formData)
    const filledFields = fields.filter((field) => field !== "" && field !== null).length
    return Math.round((filledFields / fields.length) * 100)
  }

  const handlePackageSelect = (pkg: PackageOption) => {
    setSelectedPackage(pkg)
    setShowUpgradeModal(true)
  }

  const handleSubscriptionChange = () => {
    if (selectedPackage) {
      setCurrentPackage(selectedPackage.id)
      setShowUpgradeModal(false)
      setSelectedPackage(null)
    }
  }

  const getCurrentPackage = () => {
    return packages.find((pkg) => pkg.id === currentPackage)
  }

  const getActionType = (targetPackage: PackageOption) => {
    const current = getCurrentPackage()
    if (!current) return "Subscribe"

    if (current.cost < targetPackage.cost) return "Upgrade"
    if (current.cost > targetPackage.cost) return "Downgrade"
    return "Switch"
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Active":
        return "bg-green-100 text-green-800"
      case "Expired":
        return "bg-gray-100 text-gray-800"
      case "Cancelled":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="container mx-auto py-6 px-4 max-w-4xl">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Company Profile</h1>
        <p className="text-gray-600">Manage your company information and settings</p>
      </div>

      <div className="mb-6">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-medium text-gray-700">Profile Completion</span>
          <span className="text-sm font-medium text-gray-700">{calculateProgress()}% Complete</span>
        </div>
        <Progress value={calculateProgress()} className="h-2" />
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="company-info" className="flex items-center gap-2">
            <Building2 className="w-4 h-4" />
            Company Information
          </TabsTrigger>
          <TabsTrigger value="account-admin" className="flex items-center gap-2">
            <Settings className="w-4 h-4" />
            Account Administration
          </TabsTrigger>
          <TabsTrigger value="business-verification" className="flex items-center gap-2">
            <Shield className="w-4 h-4" />
            Business Verification
          </TabsTrigger>
          <TabsTrigger value="package-subscription" className="flex items-center gap-2">
            <Package className="w-4 h-4" />
            Package Subscription
          </TabsTrigger>
        </TabsList>

        <TabsContent value="company-info">
          <Card>
            <CardHeader>
              <CardTitle>Company Information</CardTitle>
              <CardDescription>Please provide your company details.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="companyName">
                  Company Name <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="companyName"
                  placeholder="Enter company name"
                  value={formData.companyName}
                  onChange={(e) => handleInputChange("companyName", e.target.value)}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="companyType">
                    Company Type <span className="text-red-500">*</span>
                  </Label>
                  <Select
                    value={formData.companyType}
                    onValueChange={(value) => handleInputChange("companyType", value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select company type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="corporation">Corporation</SelectItem>
                      <SelectItem value="llc">LLC</SelectItem>
                      <SelectItem value="partnership">Partnership</SelectItem>
                      <SelectItem value="sole-proprietorship">Sole Proprietorship</SelectItem>
                      <SelectItem value="nonprofit">Non-Profit</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="companySize">
                    Company Size <span className="text-red-500">*</span>
                  </Label>
                  <Select
                    value={formData.companySize}
                    onValueChange={(value) => handleInputChange("companySize", value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select company size" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1-10">1-10 employees</SelectItem>
                      <SelectItem value="11-50">11-50 employees</SelectItem>
                      <SelectItem value="51-200">51-200 employees</SelectItem>
                      <SelectItem value="201-500">201-500 employees</SelectItem>
                      <SelectItem value="501-1000">501-1000 employees</SelectItem>
                      <SelectItem value="1000+">1000+ employees</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="country">
                    Country <span className="text-red-500">*</span>
                  </Label>
                  <Select value={formData.country} onValueChange={(value) => handleInputChange("country", value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select country" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="us">United States</SelectItem>
                      <SelectItem value="ca">Canada</SelectItem>
                      <SelectItem value="uk">United Kingdom</SelectItem>
                      <SelectItem value="de">Germany</SelectItem>
                      <SelectItem value="fr">France</SelectItem>
                      <SelectItem value="au">Australia</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="cityLocation">City / Location</Label>
                  <Input
                    id="cityLocation"
                    placeholder="Enter city or location"
                    value={formData.cityLocation}
                    onChange={(e) => handleInputChange("cityLocation", e.target.value)}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="businessEmail">Official Business Email</Label>
                <Input
                  id="businessEmail"
                  type="email"
                  placeholder="company@example.com"
                  value={formData.businessEmail}
                  onChange={(e) => handleInputChange("businessEmail", e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="phoneNumber">Official Phone Number</Label>
                <div className="flex gap-2">
                  <Select defaultValue="+1">
                    <SelectTrigger className="w-24">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="+1">🇺🇸 +1</SelectItem>
                      <SelectItem value="+44">🇬🇧 +44</SelectItem>
                      <SelectItem value="+49">🇩🇪 +49</SelectItem>
                      <SelectItem value="+33">🇫🇷 +33</SelectItem>
                      <SelectItem value="+61">🇦🇺 +61</SelectItem>
                    </SelectContent>
                  </Select>
                  <Input
                    id="phoneNumber"
                    placeholder="712 000 000"
                    value={formData.phoneNumber}
                    onChange={(e) => handleInputChange("phoneNumber", e.target.value)}
                    className="flex-1"
                  />
                </div>
                <p className="text-xs text-gray-500">Enter numbers only (spaces and hyphens allowed)</p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="website">Website URL</Label>
                <Input
                  id="website"
                  placeholder="https://www.company.com"
                  value={formData.website}
                  onChange={(e) => handleInputChange("website", e.target.value)}
                />
              </div>

              <div className="flex justify-end">
                <Button onClick={() => setActiveTab("account-admin")}>Continue</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="account-admin">
          <Card>
            <CardHeader>
              <CardTitle>Account Administration</CardTitle>
              <CardDescription>Manage your account settings and permissions.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="adminEmail">Administrator Email</Label>
                  <Input id="adminEmail" type="email" placeholder="admin@company.com" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="billingEmail">Billing Contact Email</Label>
                  <Input id="billingEmail" type="email" placeholder="billing@company.com" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="timezone">Timezone</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select timezone" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="est">Eastern Time (EST)</SelectItem>
                      <SelectItem value="cst">Central Time (CST)</SelectItem>
                      <SelectItem value="mst">Mountain Time (MST)</SelectItem>
                      <SelectItem value="pst">Pacific Time (PST)</SelectItem>
                      <SelectItem value="utc">UTC</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="currency">Default Currency</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select currency" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="usd">USD - US Dollar</SelectItem>
                      <SelectItem value="eur">EUR - Euro</SelectItem>
                      <SelectItem value="gbp">GBP - British Pound</SelectItem>
                      <SelectItem value="cad">CAD - Canadian Dollar</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="flex justify-between">
                <Button variant="outline" onClick={() => setActiveTab("company-info")}>
                  Back
                </Button>
                <Button onClick={() => setActiveTab("business-verification")}>Continue</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="business-verification">
          <Card>
            <CardHeader>
              <CardTitle>Business Verification</CardTitle>
              <CardDescription>Verify your business credentials to complete registration.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="tinNumber">
                  TIN Number <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="tinNumber"
                  placeholder="Enter TIN number"
                  value={formData.tinNumber}
                  onChange={(e) => handleInputChange("tinNumber", e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label>
                  Business License <span className="text-red-500">*</span>
                </Label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-gray-400 transition-colors">
                  <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                  <p className="text-sm font-medium text-gray-700 mb-1">Click to upload or drag and drop</p>
                  <p className="text-xs text-gray-500">PDF, JPG, PNG (max 10MB)</p>
                  <input
                    type="file"
                    className="hidden"
                    accept=".pdf,.jpg,.jpeg,.png"
                    onChange={(e) => handleFileUpload("businessLicense", e.target.files?.[0] || null)}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label>Company Logo</Label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-gray-400 transition-colors">
                  <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                  <p className="text-sm font-medium text-gray-700 mb-1">Click to upload or drag and drop</p>
                  <p className="text-xs text-gray-500">JPG, PNG, SVG (max 5MB) - Optional</p>
                  <input
                    type="file"
                    className="hidden"
                    accept=".jpg,.jpeg,.png,.svg"
                    onChange={(e) => handleFileUpload("companyLogo", e.target.files?.[0] || null)}
                  />
                </div>
              </div>

              <div className="flex justify-between">
                <Button variant="outline" onClick={() => setActiveTab("account-admin")}>
                  Back
                </Button>
                <Button className="bg-green-500 hover:bg-green-600">Save Profile</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="package-subscription">
          <div className="space-y-6">
            {/* Current Package Status */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Crown className="w-5 h-5 text-yellow-500" />
                  Current Subscription
                </CardTitle>
                <CardDescription>Your active package and usage details</CardDescription>
              </CardHeader>
              <CardContent>
                {getCurrentPackage() && (
                  <div className="flex items-center justify-between p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border border-blue-200">
                    <div>
                      <h3 className="text-lg font-semibold text-blue-900">{getCurrentPackage()?.name}</h3>
                      <p className="text-blue-700">
                        ${getCurrentPackage()?.cost}/month • {getCurrentPackage()?.jobPostCount} job posts
                      </p>
                      <div className="flex items-center gap-4 mt-2 text-sm text-blue-600">
                        <span className="flex items-center gap-1">
                          <Briefcase className="w-4 h-4" />
                          12 of {getCurrentPackage()?.jobPostCount} posts used
                        </span>
                        <span className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          Renews Feb 15, 2024
                        </span>
                      </div>
                    </div>
                    <Badge className="bg-green-100 text-green-800">Active</Badge>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Available Packages */}
            <Card>
              <CardHeader>
                <CardTitle>Available Packages</CardTitle>
                <CardDescription>Choose the perfect plan for your hiring needs</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {packages.map((pkg) => (
                    <div
                      key={pkg.id}
                      className={`relative border rounded-lg p-6 hover:shadow-lg transition-shadow ${
                        pkg.id === currentPackage
                          ? "border-blue-500 bg-blue-50"
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                    >
                      {pkg.popular && (
                        <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                          <Badge className="bg-orange-500 text-white">
                            <Star className="w-3 h-3 mr-1" />
                            Most Popular
                          </Badge>
                        </div>
                      )}

                      <div className="text-center mb-4">
                        <h3 className="text-xl font-semibold">{pkg.name}</h3>
                        <div className="text-3xl font-bold text-gray-900 mt-2">
                          ${pkg.cost}
                          <span className="text-sm font-normal text-gray-500">/month</span>
                        </div>
                      </div>

                      <ul className="space-y-2 mb-6">
                        {pkg.features.map((feature, index) => (
                          <li key={index} className="flex items-center gap-2 text-sm">
                            <Check className="w-4 h-4 text-green-500 flex-shrink-0" />
                            {feature}
                          </li>
                        ))}
                      </ul>

                      {pkg.id === currentPackage ? (
                        <Button disabled className="w-full">
                          Current Plan
                        </Button>
                      ) : (
                        <Button
                          onClick={() => handlePackageSelect(pkg)}
                          className="w-full"
                          variant={pkg.popular ? "default" : "outline"}
                        >
                          {getActionType(pkg)} to {pkg.name}
                        </Button>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Subscription History */}
            <Card>
              <CardHeader>
                <CardTitle>Subscription History</CardTitle>
                <CardDescription>Your package subscription and billing history</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Package</TableHead>
                      <TableHead>Action</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Amount</TableHead>
                      <TableHead>Duration</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {subscriptionHistory.map((history) => (
                      <TableRow key={history.id}>
                        <TableCell className="font-medium">{history.packageName}</TableCell>
                        <TableCell>
                          <Badge variant="outline">{history.action}</Badge>
                        </TableCell>
                        <TableCell>{new Date(history.date).toLocaleDateString()}</TableCell>
                        <TableCell>${history.amount}</TableCell>
                        <TableCell>{history.duration}</TableCell>
                        <TableCell>
                          <Badge className={getStatusColor(history.status)}>{history.status}</Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      {/* Package Change Confirmation Modal */}
      <Dialog open={showUpgradeModal} onOpenChange={setShowUpgradeModal}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>{selectedPackage && getActionType(selectedPackage)} Package</DialogTitle>
            <DialogDescription>
              {selectedPackage && (
                <>
                  You are about to {getActionType(selectedPackage).toLowerCase()} to the{" "}
                  <strong>{selectedPackage.name}</strong> for ${selectedPackage.cost}/month.
                </>
              )}
            </DialogDescription>
          </DialogHeader>

          {selectedPackage && (
            <div className="space-y-4">
              <div className="bg-gray-50 p-4 rounded-lg">
                <h4 className="font-medium mb-2">Package Details:</h4>
                <ul className="space-y-1 text-sm">
                  {selectedPackage.features.slice(0, 4).map((feature, index) => (
                    <li key={index} className="flex items-center gap-2">
                      <Check className="w-3 h-3 text-green-500" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex items-center justify-between text-sm">
                <span>Monthly Cost:</span>
                <span className="font-semibold">${selectedPackage.cost}</span>
              </div>

              <div className="flex items-center justify-between text-sm">
                <span>Billing Date:</span>
                <span>Immediate</span>
              </div>
            </div>
          )}

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowUpgradeModal(false)}>
              Cancel
            </Button>
            <Button onClick={handleSubscriptionChange}>
              Confirm {selectedPackage && getActionType(selectedPackage)}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
