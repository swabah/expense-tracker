import {
  Button,
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "@/components/common";

/**
 * Home page component - Example of using the modular structure
 */
export const Home = () => {
  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">
          Welcome to Your Expense Tracker
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          A modern React application built with Bun, Vite, and Tailwind CSS.
          Ready for scalable development with a modular architecture.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>🚀 Modern Stack</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600">
              Built with the latest technologies: React 19, Bun runtime, and
              Tailwind CSS for rapid development.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>📁 Modular Structure</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600">
              Organized folder structure with components, hooks, utilities, and
              features for scalability.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>🎨 Tailwind CSS</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600">
              Utility-first CSS framework configured and ready to use with
              custom theme extensions.
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="flex justify-center gap-4 pt-4">
        <Button variant="primary" size="lg">
          Get Started
        </Button>
        <Button variant="outline" size="lg">
          Learn More
        </Button>
      </div>
    </div>
  );
};
