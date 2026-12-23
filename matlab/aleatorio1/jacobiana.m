function J = jacobiana(articulaciones)
% robEval v17 - Aleatorio1: 3 de revolucion -> J de 6x3
T = cinematicaDirecta(articulaciones);
z0 = [0;0;1];      p0 = [0;0;0];
z1 = T{1}(1:3,3);  p1 = T{1}(1:3,4);
z2 = T{2}(1:3,3);  p2 = T{2}(1:3,4);
pe = T{3}(1:3,4);

J = zeros(6,3);
J(:,1) = [cross(z0, pe - p0); z0];
J(:,2) = [cross(z1, pe - p1); z1];
J(:,3) = [cross(z2, pe - p2); z2];
end
