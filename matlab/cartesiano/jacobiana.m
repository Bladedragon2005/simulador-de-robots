function J = jacobiana(articulaciones)
% robEval v17 - Cartesiano: P P P R -> J de 6x4
T = cinematicaDirecta(articulaciones);
z0 = [0;0;1];
z1 = T{1}(1:3,3);
z2 = T{2}(1:3,3);
z3 = T{3}(1:3,3);  p3 = T{3}(1:3,4);
pe = T{4}(1:3,4);

J = zeros(6,4);
J(:,1) = [z0; 0; 0; 0];                 % prismatica en Z
J(:,2) = [z1; 0; 0; 0];                 % prismatica en X
J(:,3) = [z2; 0; 0; 0];                 % prismatica en Y
J(:,4) = [cross(z3, pe - p3); z3];      % revolucion (gira la herramienta)
end
