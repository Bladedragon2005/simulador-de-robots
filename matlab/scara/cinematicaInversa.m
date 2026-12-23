function q_deseada = cinematicaInversa(locDeseada)
l1 = 400; l2 = 300; l3 = 200; l4 = 300;
px = locDeseada(1,4);  py = locDeseada(2,4);  pz = locDeseada(3,4);

q3 = l1 - l4 - pz;

D = (px^2 + py^2 - l2^2 - l3^2) / (2*l2*l3);
D = max(min(D,1),-1);
phi = atan2d(sqrt(1 - D^2), D);
q1 = atan2d(py, px) - atan2d(l3*sind(phi), l2 + l3*cosd(phi));
q2 = -phi;

theta = atan2d(locDeseada(2,1), locDeseada(1,1));
q4 = q1 - q2 - theta;
q4 = mod(q4 + 180, 360) - 180;

q_deseada = [q1 q2 q3 q4 0 0];
end
