'use client';

import React, { useState, useEffect } from 'react';
import { useSession } from '@/components/SessionProvider';
import { usePageTracking } from '@/hooks/usePageTracking';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  Monitor, 
  Smartphone, 
  Tablet, 
  Bot, 
  Clock, 
  Eye, 
  MousePointer,
  Activity,
  User,
  Globe
} from 'lucide-react';

interface AnalyticsDashboardProps {
  className?: string;
  compact?: boolean;
}

export const AnalyticsDashboard: React.FC<AnalyticsDashboardProps> = ({
  className = '',
  compact = false,
}) => {
  const { sessionData, sessionId, isReturning, deviceType, isLoading } = useSession();
  const { currentPage, timeOnPage, pageViews } = usePageTracking();
  const [visitedPages, setVisitedPages] = useState<string[]>([]);
  const [dwellSections, setDwellSections] = useState<Map<string, number>>(new Map());

  useEffect(() => {
    if (currentPage && !visitedPages.includes(currentPage)) {
      setVisitedPages((prev) => [...prev, currentPage]);
    }
  }, [currentPage, visitedPages]);

  useEffect(() => {
    // Track high dwell sections (this would normally come from the backend)
    const updateDwellSections = () => {
      const sections = document.querySelectorAll('[data-track-section]');
      const newDwellSections = new Map<string, number>();
      
      sections.forEach((section) => {
        const sectionId = section.getAttribute('data-track-section');
        const dwellTime = parseInt(section.getAttribute('data-dwell-time') || '0');
        if (sectionId && dwellTime > 0) {
          newDwellSections.set(sectionId, dwellTime);
        }
      });
      
      setDwellSections(newDwellSections);
    };

    const interval = setInterval(updateDwellSections, 2000);
    return () => clearInterval(interval);
  }, []);

  const getDeviceIcon = () => {
    switch (deviceType) {
      case 'mobile':
        return <Smartphone className="w-4 h-4" />;
      case 'tablet':
        return <Tablet className="w-4 h-4" />;
      case 'bot':
        return <Bot className="w-4 h-4" />;
      default:
        return <Monitor className="w-4 h-4" />;
    }
  };

  const formatTime = (ms: number) => {
    const seconds = Math.floor(ms / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    
    if (hours > 0) {
      return `${hours}h ${minutes % 60}m`;
    } else if (minutes > 0) {
      return `${minutes}m ${seconds % 60}s`;
    } else {
      return `${seconds}s`;
    }
  };

  if (isLoading) {
    return (
      <Card className={className}>
        <CardContent className="flex items-center justify-center p-6">
          <Activity className="w-6 h-6 animate-pulse" />
          <span className="ml-2 text-sm text-muted-foreground">Loading analytics...</span>
        </CardContent>
      </Card>
    );
  }

  if (compact) {
    return (
      <Card className={className}>
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                {getDeviceIcon()}
                <span className="text-sm capitalize">{deviceType}</span>
              </div>
              <Badge variant={isReturning ? 'secondary' : 'default'}>
                {isReturning ? 'Returning' : 'New'} Visitor
              </Badge>
            </div>
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-1">
                <Clock className="w-3 h-3" />
                {formatTime(timeOnPage)}
              </div>
              <div className="flex items-center gap-1">
                <Eye className="w-3 h-3" />
                {pageViews} pages
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className={`grid gap-4 ${className}`}>
      {/* Session Info Card */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <User className="w-5 h-5" />
            Session Information
          </CardTitle>
          <CardDescription>Current tracking session details</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm font-medium">Session ID</p>
                <p className="text-xs text-muted-foreground font-mono">
                  {sessionId ? sessionId.slice(0, 20) + '...' : 'Not initialized'}
                </p>
              </div>
              <div>
                <p className="text-sm font-medium">Device Type</p>
                <div className="flex items-center gap-2 mt-1">
                  {getDeviceIcon()}
                  <span className="text-sm capitalize">{deviceType}</span>
                </div>
              </div>
              <div>
                <p className="text-sm font-medium">Visitor Type</p>
                <Badge variant={isReturning ? 'secondary' : 'default'} className="mt-1">
                  {isReturning ? 'Returning' : 'New'} Visitor
                </Badge>
              </div>
              <div>
                <p className="text-sm font-medium">Session Number</p>
                <p className="text-sm">{sessionData?.sessionNumber || 1}</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Activity Metrics Card */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Activity className="w-5 h-5" />
            Activity Metrics
          </CardTitle>
          <CardDescription>Real-time engagement tracking</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-sm font-medium">Time on Current Page</span>
                <span className="text-sm text-muted-foreground">{formatTime(timeOnPage)}</span>
              </div>
              <Progress value={Math.min(100, (timeOnPage / 300000) * 100)} />
            </div>
            
            <div>
              <p className="text-sm font-medium mb-2">Pages Visited ({visitedPages.length})</p>
              <div className="space-y-1">
                {visitedPages.map((page, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <Globe className="w-3 h-3 text-muted-foreground" />
                    <span className="text-xs font-mono">{page}</span>
                  </div>
                ))}
              </div>
            </div>

            {dwellSections.size > 0 && (
              <div>
                <p className="text-sm font-medium mb-2">High Engagement Sections</p>
                <div className="space-y-2">
                  {Array.from(dwellSections.entries()).map(([sectionId, dwellTime]) => (
                    <div key={sectionId} className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <MousePointer className="w-3 h-3 text-muted-foreground" />
                        <span className="text-xs">{sectionId}</span>
                      </div>
                      <span className="text-xs text-muted-foreground">
                        {formatTime(dwellTime)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AnalyticsDashboard;