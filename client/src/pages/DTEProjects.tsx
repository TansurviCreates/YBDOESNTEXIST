import React, { useState } from 'react';
import { Wrench, ShoppingCart, Eye, Calendar, User, Play, Image, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useCart } from '@/contexts/CartContext';
import { useAuth } from '@/contexts/AuthContext';
import AuthModal from '@/components/AuthModal';
import { useProjects } from '@/hooks/useAdminContent';

const DTEProjects: React.FC = () => {
  const { user } = useAuth();
  const { addToCart } = useCart();
  const [showAuthModal, setShowAuthModal] = useState(false);
  
  // Fetch projects from backend
  const { data: projects = [], isLoading, error } = useProjects();
  
  // Fill missing projects with placeholders for 19 total
  const allProjects = Array.from({ length: 19 }, (_, index) => {
    const existingProject = projects.find(p => p.groupNumber === index + 1);
    return existingProject || {
      id: `placeholder-${index + 1}`,
      title: `DTE Project ${index + 1}`,
      description: 'Project details will be added by admin',
      components: 'Components list not available',
      price: 0,
      imageUrl: null,
      videoUrl: null,
      tags: null,
      groupNumber: index + 1,
      teamMembers: null,
      createdAt: new Date()
    };
  });

  const handleAddToCart = (project: any) => {
    if (!user) {
      setShowAuthModal(true);
      return;
    }
    
    if ((project.price || 0) > 0) {
      addToCart({
        id: project.id,
        name: project.title,
        price: project.price,
      });
    }
  };

  const handleViewDetails = (projectId: string) => {
    if (!user) {
      setShowAuthModal(true);
      return;
    }
    // Handle view details logic
    console.log('Viewing project details:', projectId);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold" data-testid="text-page-title">DTE Electronic Projects</h1>
            <p className="text-muted-foreground mt-2">
              Explore 19 innovative electronic microprojects with detailed components and implementation guides.
            </p>
          </div>
        </div>

        {isLoading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="w-8 h-8 animate-spin" />
            <span className="ml-2">Loading projects...</span>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {allProjects.map((project) => (
              <Card key={project.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-lg" data-testid={`text-project-title-${project.id}`}>
                        {project.title}
                      </CardTitle>
                      <Badge variant="outline" className="mt-2">
                        Project {project.groupNumber}
                      </Badge>
                    </div>
                    <Wrench className="w-6 h-6 text-green-600 flex-shrink-0 ml-2" />
                  </div>
                </CardHeader>
                
                <CardContent className="space-y-3">
                  {project.description && project.description !== 'Project details will be added by admin' && (
                    <p className="text-sm text-muted-foreground">
                      {project.description}
                    </p>
                  )}
                  
                  {project.components && project.components !== 'Components list not available' && (
                    <div>
                      <h4 className="text-sm font-medium mb-1">Components:</h4>
                      <p className="text-xs text-muted-foreground">
                        {project.components}
                      </p>
                    </div>
                  )}
                  
                  {project.teamMembers && Array.isArray(project.teamMembers) && project.teamMembers.length > 0 && (
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <User className="w-4 h-4" />
                      <span>{project.teamMembers.join(', ')}</span>
                    </div>
                  )}

                  {project.imageUrl && (
                    <div>
                      <img 
                        src={project.imageUrl} 
                        alt={project.title}
                        className="w-full h-32 object-cover rounded-lg"
                      />
                    </div>
                  )}
                  
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="w-4 h-4" />
                    <span>{new Date(project.createdAt).toLocaleDateString()}</span>
                  </div>
                  
                  {(project.price || 0) > 0 ? (
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-bold text-green-600">₹{project.price}</span>
                      <Button 
                        size="sm"
                        onClick={() => handleAddToCart(project)}
                        data-testid={`button-add-to-cart-${project.id}`}
                      >
                        <ShoppingCart className="w-4 h-4 mr-1" />
                        Add to Cart
                      </Button>
                    </div>
                  ) : (
                    <div className="text-center py-4">
                      <p className="text-sm text-muted-foreground italic">
                        Project pricing not set
                      </p>
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => handleViewDetails(project.id)}
                        data-testid={`button-view-details-${project.id}`}
                        className="mt-2"
                      >
                        <Eye className="w-4 h-4 mr-1" />
                        View Details
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Info card for admin */}
        <Card className="bg-green-50 dark:bg-green-950 border-green-200 dark:border-green-800">
          <CardContent className="pt-6">
            <div className="flex items-center gap-2 mb-2">
              <Wrench className="w-5 h-5 text-green-600" />
              <h3 className="font-semibold text-green-900 dark:text-green-100">For Administrators</h3>
            </div>
            <p className="text-sm text-green-700 dark:text-green-300">
              As an admin, you can manage all 19 DTE projects. Add descriptions, components lists, 
              set pricing, upload images/videos, and assign team members through the admin panel.
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Authentication Modal */}
      {showAuthModal && (
        <AuthModal 
          open={showAuthModal} 
          onClose={() => setShowAuthModal(false)} 
        />
      )}
    </div>
  );
};

export default DTEProjects;