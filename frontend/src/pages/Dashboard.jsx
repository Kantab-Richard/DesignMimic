import React, { useState, useContext, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Upload, Eye, Download, Heart, Edit, Trash2, Plus } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Avatar, AvatarImage, AvatarFallback } from '../components/ui/avatar';
import { UserContext } from '../context/UserContext';

const Dashboard = () => {
  const { user } = useContext(UserContext);
  const [userDesigns, setUserDesigns] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate('/login');
    } else {
      const fetchDesigns = async () => {
        try {
          const response = await fetch(`http://localhost:5000/designs/user/${user.id}`);
          const data = await response.json();
          setUserDesigns(data);
        } catch (error) {
          console.error("Error fetching user designs:", error);
        }
        setIsLoading(false);
      };

      fetchDesigns();
    }
  }, [user, navigate]);

  const stats = {
    totalDesigns: userDesigns.length,
    totalDownloads: userDesigns.reduce((sum, d) => sum + d.downloads, 0),
    totalViews: userDesigns.reduce((sum, d) => sum + d.views, 0),
    totalLikes: userDesigns.reduce((sum, d) => sum + d.likes, 0),
  };

  if (isLoading || !user) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Card className="p-6 mb-8">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between">
            <div className="flex items-center space-x-4 mb-4 md:mb-0">
              <Avatar className="w-20 h-20">
                <AvatarImage src={user.avatar} alt={user.name} />
                <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">{user.name}</h1>
                <p className="text-gray-600">@{user.username}</p>
                <p className="text-sm text-gray-500">Member since {new Date(user.createdAt).toLocaleDateString()}</p>
              </div>
            </div>
            <div className="flex space-x-3">
              <Button variant="outline">Edit Profile</Button>
              <Link to="/upload">
                <Button className="bg-gradient-to-r from-purple-600 to-blue-500 hover:from-purple-700 hover:to-blue-600">
                  <Plus className="w-4 h-4 mr-2" />
                  Upload Design
                </Button>
              </Link>
            </div>
          </div>
        </Card>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Total Designs</p>
                <p className="text-3xl font-bold text-gray-900">{stats.totalDesigns}</p>
              </div>
              <Upload className="w-8 h-8 text-purple-600" />
            </div>
          </Card>
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Total Downloads</p>
                <p className="text-3xl font-bold text-gray-900">{stats.totalDownloads.toLocaleString()}</p>
              </div>
              <Download className="w-8 h-8 text-blue-600" />
            </div>
          </Card>
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Total Views</p>
                <p className="text-3xl font-bold text-gray-900">{stats.totalViews.toLocaleString()}</p>
              </div>
              <Eye className="w-8 h-8 text-green-600" />
            </div>
          </Card>
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Total Likes</p>
                <p className="text-3xl font-bold text-gray-900">{stats.totalLikes.toLocaleString()}</p>
              </div>
              <Heart className="w-8 h-8 text-red-600" />
            </div>
          </Card>
        </div>

        <Tabs defaultValue="published" className="w-full">
          <TabsList className="mb-6">
            <TabsTrigger value="published">Published ({userDesigns.length})</TabsTrigger>
            <TabsTrigger value="drafts">Drafts (0)</TabsTrigger>
            <TabsTrigger value="pending">Pending Review (0)</TabsTrigger>
          </TabsList>

          <TabsContent value="published">
            {userDesigns.length > 0 ? (
              <div className="space-y-4">
                {userDesigns.map((design) => (
                  <Card key={design.id} className="p-6">
                    <div className="flex flex-col md:flex-row gap-6">
                      <img
                        src={design.preview_image}
                        alt={design.title}
                        className="w-full md:w-48 h-32 object-cover rounded-lg"
                      />
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <h3 className="text-xl font-semibold text-gray-900 mb-1">{design.title}</h3>
                            <div className="flex items-center space-x-4 text-sm text-gray-600">
                              <span className="flex items-center">
                                <Eye className="w-4 h-4 mr-1" />
                                {design.views.toLocaleString()}
                              </span>
                              <span className="flex items-center">
                                <Download className="w-4 h-4 mr-1" />
                                {design.downloads.toLocaleString()}
                              </span>
                              <span className="flex items-center">
                                <Heart className="w-4 h-4 mr-1" />
                                {design.likes.toLocaleString()}
                              </span>
                            </div>
                          </div>
                          {design.isPremium && (
                            <Badge className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white border-0">
                              ${design.price}
                            </Badge>
                          )}
                        </div>
                        <p className="text-gray-600 text-sm mb-4 line-clamp-2">{design.description}</p>
                        <div className="flex items-center space-x-2">
                          <Link to={`/design/${design.id}`}>
                            <Button variant="outline" size="sm">
                              <Eye className="w-4 h-4 mr-2" />
                              View
                            </Button>
                          </Link>
                          <Button variant="outline" size="sm">
                            <Edit className="w-4 h-4 mr-2" />
                            Edit
                          </Button>
                          <Button variant="outline" size="sm" className="text-red-600 hover:text-red-700">
                            <Trash2 className="w-4 h-4 mr-2" />
                            Delete
                          </Button>
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            ) : (
              <Card className="p-12 text-center">
                <Upload className="w-16 h-16 mx-auto text-gray-400 mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">No designs yet</h3>
                <p className="text-gray-600 mb-6">Upload your first design to get started</p>
                <Link to="/upload">
                  <Button className="bg-gradient-to-r from-purple-600 to-blue-500 hover:from-purple-700 hover:to-blue-600">
                    <Plus className="w-4 h-4 mr-2" />
                    Upload Design
                  </Button>
                </Link>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="drafts">
            <Card className="p-12 text-center">
              <p className="text-gray-600">No drafts saved</p>
            </Card>
          </TabsContent>

          <TabsContent value="pending">
            <Card className="p-12 text-center">
              <p className="text-gray-600">No designs pending review</p>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      <Footer />
    </div>
  );
};

export default Dashboard;